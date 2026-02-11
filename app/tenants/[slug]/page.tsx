"use client";

import { use } from "react";
import { getTenantBySlug } from "@/lib/mock-data";
import { notFound } from "next/navigation";

export default function TenantPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const tenant = getTenantBySlug(slug);

  // SECURE CHECK: Ensure the current domain actually belongs to this tenant slug
  if (typeof window !== 'undefined') {
    const currentHost = window.location.host;
    const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000';
    
    // Check if current host is either the custom domain OR the subdomain
    const isValidDomain = tenant && (
      tenant.domain === currentHost || 
      currentHost === `${tenant.slug}.${rootDomain}`
    );

    if (!isValidDomain) {
      window.location.href = `http://${rootDomain}/login`;
      return null;
    }
  }

  if (!tenant) {
    return notFound();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div 
        className="w-full max-w-2xl rounded-2xl bg-white p-12 shadow-xl border-t-8"
        style={{ borderTopColor: tenant.primaryColor }}
      >
        <div className="flex flex-col items-center gap-4">
          <div 
            className="flex h-20 w-20 items-center justify-center rounded-full text-white text-3xl font-bold"
            style={{ backgroundColor: tenant.primaryColor }}
          >
            {tenant.name[0]}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
            Welcome to {tenant.name}
          </h1>
          <p className="text-lg text-gray-600">
            This is your dedicated {tenant.slug} workspace.
          </p>
          
          <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {['Dashboard', 'Team', 'Settings', 'Projects'].map((item) => (
              <div 
                key={item}
                className="flex cursor-pointer flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-gray-200"
              >
                <div 
                  className="mb-2 h-2 w-10 rounded-full"
                  style={{ backgroundColor: tenant.primaryColor }}
                />
                <h3 className="font-semibold text-gray-900">{item}</h3>
                <p className="text-sm text-gray-500">Manage your {item.toLowerCase()} here.</p>
              </div>
            ))}
          </div>

          <button 
            onClick={() => window.location.href = 'http://localhost:3000/login'}
            className="mt-12 text-sm font-medium text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← Logout and switch domain
          </button>
        </div>
      </div>
    </div>
  );
}
