export type SeedOrganization = {
  name: string;
  slug: string;
};

export type SeedUser = {
  email: string;
  displayName: string;
  organizationSlug: string;
  role: string;
};

export const seedOrganizations: SeedOrganization[] = [
  {
    name: "Acme B2B",
    slug: "acme-b2b"
  }
];

export const seedUsers: SeedUser[] = [
  {
    email: "admin@acme.test",
    displayName: "Admin User",
    organizationSlug: "acme-b2b",
    role: "admin"
  }
];

export async function seed() {
  console.log(JSON.stringify({ seedOrganizations, seedUsers }, null, 2));
}
