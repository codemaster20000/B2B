import { prisma } from "./db";
import { seedOrganizations, seedUsers } from "../../db/seed";

export type OrganizationSummary = {
  name: string;
  slug: string;
  memberCount: number;
  adminCount: number;
};

export function buildOrganizationSummaries(
  organizations: Array<{ name: string; slug: string }>,
  memberships: Array<{ organizationSlug: string; role: string }>
): OrganizationSummary[] {
  return organizations.map((organization) => {
    const members = memberships.filter((membership) => membership.organizationSlug === organization.slug);
    const adminCount = members.filter((membership) => membership.role === "admin").length;

    return {
      name: organization.name,
      slug: organization.slug,
      memberCount: members.length,
      adminCount
    };
  });
}

export async function getOrganizationSummaries(): Promise<OrganizationSummary[]> {
  try {
    const organizations = await prisma.organization.findMany({
      include: {
        memberships: {
          select: {
            role: true
          }
        }
      },
      orderBy: {
        createdAt: "asc"
      }
    });

    return organizations.map((organization) => ({
      name: organization.name,
      slug: organization.slug,
      memberCount: organization.memberships.length,
      adminCount: organization.memberships.filter((membership) => membership.role === "admin").length
    }));
  } catch {
    return buildOrganizationSummaries(
      seedOrganizations,
      seedUsers.map((user) => ({ organizationSlug: user.organizationSlug, role: user.role }))
    );
  }
}
