import { NextRequest, NextResponse } from "next/server";
import { TENANTS } from "./lib/mock-data";

export const config = {
  matcher: [
    "/((?!api/|_next/|_static/|_vercel|[\\w-]+\\.\\w+).*)",
  ],
};

export default async function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const hostname = req.headers.get("host") || "";

  // Set the root domain (change this based on your environment)
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000";
  
  // 1. Root Domain Access (Login & Main Landing)
  // We check if it's the exact root domain OR starting with 'www.' on the root domain
  if (hostname === rootDomain || hostname === `www.${rootDomain}`) {
    if (url.pathname.startsWith('/tenants')) {
      return new NextResponse(null, { status: 404 });
    }
    return NextResponse.next();
  }

  // 2. Find matching tenant for individual domain or subdomain
  // We look for:
  // - Exact match in TENANTS.domain (custom domains)
  // - Match in slug (subdomains: slug.localhost:3000)
  const tenant = TENANTS.find(t => 
    t.domain === hostname || 
    hostname === `${t.slug}.${rootDomain}`
  );

  if (tenant) {
    // SECURITY: Prevent manual access to /tenants/[slug] paths directly.
    if (url.pathname.startsWith('/tenants')) {
      return new NextResponse("Access Denied: Restricted Path", { status: 403 });
    }

    const searchParams = url.searchParams.toString();
    const path = `${url.pathname}${searchParams.length > 0 ? `?${searchParams}` : ""}`;
    
    // Rewrite to the tenant-specific page
    return NextResponse.rewrite(new URL(`/tenants/${tenant.slug}${path}`, req.url));
  }

  // 3. SECURITY: If code fails to find a domain/tenant, block all access.
  return new NextResponse("Forbidden: Unrecognized Tenant Domain", { status: 404 });
}
