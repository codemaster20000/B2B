import { prisma } from "../src/lib/db";
import { seedOrganizations, seedUsers } from "./seed";

async function main() {
  for (const organization of seedOrganizations) {
    await prisma.organization.upsert({
      where: {
        slug: organization.slug
      },
      create: {
        name: organization.name,
        slug: organization.slug
      },
      update: {
        name: organization.name
      }
    });
  }

  for (const user of seedUsers) {
    const organization = await prisma.organization.findUnique({
      where: {
        slug: user.organizationSlug
      }
    });

    if (!organization) {
      throw new Error(`Missing organization for seed user ${user.email}`);
    }

    const createdUser = await prisma.user.upsert({
      where: {
        email: user.email
      },
      create: {
        email: user.email,
        displayName: user.displayName
      },
      update: {
        displayName: user.displayName
      }
    });

    await prisma.membership.upsert({
      where: {
        organizationId_userId: {
          organizationId: organization.id,
          userId: createdUser.id
        }
      },
      create: {
        organizationId: organization.id,
        userId: createdUser.id,
        role: user.role
      },
      update: {
        role: user.role
      }
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
