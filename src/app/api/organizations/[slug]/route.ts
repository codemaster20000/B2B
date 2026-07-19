import { NextResponse } from "next/server";
import { getOrganizationDetail } from "../../../../lib/organizations";

type OrganizationRouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, { params }: OrganizationRouteContext) {
  const { slug } = await params;
  const organization = await getOrganizationDetail(slug);

  if (!organization) {
    return NextResponse.json({ code: "ORGANIZATION_NOT_FOUND", message: "Organization not found." }, { status: 404 });
  }

  return NextResponse.json({ organization });
}
