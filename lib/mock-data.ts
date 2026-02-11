export type Tenant = {
  id: string;
  name: string;
  slug: string; // Used for subdomain (e.g., slug.localhost:3000)
  domain?: string; // Optional custom domain
  logo?: string;
  primaryColor?: string;
};

export type User = {
  id: string;
  phone: string;
  name: string;
  tenantId: string;
};

export const TENANTS: Tenant[] = [
  {
    id: "1",
    name: "Acme Corp",
    slug: "acme",
    domain: process.env.NEXT_PUBLIC_DOMAIN_1 || "acme-saas.com",
    primaryColor: "#3b82f6",
  },
  {
    id: "2",
    name: "Globex Corporation",
    slug: "globex",
    domain: process.env.NEXT_PUBLIC_DOMAIN_2 || "globex-corp.io",
    primaryColor: "#ef4444",
  },
  {
    id: "3",
    name: "Nexus Systems",
    slug: "nexus",
    domain: process.env.NEXT_PUBLIC_DOMAIN_3 || "nexus-app.net",
    primaryColor: "#10b981",
  },
];

export const USERS: User[] = [
  {
    id: "101",
    phone: "1234567890",
    name: "John Doe",
    tenantId: "1", // Belongs to Acme
  },
  {
    id: "102",
    phone: "9876543210",
    name: "Jane Smith",
    tenantId: "2", // Belongs to Globex
  },
];

export function getTenantBySlug(slug: string) {
  return TENANTS.find((t) => t.slug === slug);
}

export function getUserByPhone(phone: string) {
  return USERS.find((u) => u.phone === phone);
}
