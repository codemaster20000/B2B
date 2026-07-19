import { prisma } from "./db";
import { seedOrganizations, seedUsers, type SeedUser } from "../../db/seed";

export type OrganizationSummary = {
  name: string;
  slug: string;
  memberCount: number;
  adminCount: number;
};

export type OrganizationMember = {
  email: string;
  displayName: string | null;
  role: string;
};

export type OrganizationDetail = OrganizationSummary & {
  members: OrganizationMember[];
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

export function buildOrganizationDetail(
  slug: string,
  organizations: Array<{ name: string; slug: string }>,
  users: SeedUser[]
): OrganizationDetail | null {
  const organization = organizations.find((item) => item.slug === slug);

  if (!organization) {
    return null;
  }

  const members = users
    .filter((user) => user.organizationSlug === slug)
    .map(({ email, displayName, role }) => ({ email, displayName, role }));

  return {
    ...buildOrganizationSummaries(organizations, users.map((user) => ({ organizationSlug: user.organizationSlug, role: user.role }))).find(
      (item) => item.slug === slug
    )!,
    members
  };
}

export async function getOrganizationDetail(slug: string): Promise<OrganizationDetail | null> {
  try {
    const organization = await prisma.organization.findUnique({
      where: { slug },
      include: {
        memberships: {
          include: {
            user: {
              select: { email: true, displayName: true }
            }
          },
          orderBy: { createdAt: "asc" }
        }
      }
    });

    if (!organization) {
      return null;
    }

    const members = organization.memberships.map((membership) => ({
      email: membership.user.email,
      displayName: membership.user.displayName,
      role: membership.role
    }));

    return {
      name: organization.name,
      slug: organization.slug,
      memberCount: members.length,
      adminCount: members.filter((member) => member.role === "admin").length,
      members
    };
  } catch {
    return buildOrganizationDetail(slug, seedOrganizations, seedUsers);
  }
}
