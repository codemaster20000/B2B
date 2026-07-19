import { NextResponse } from "next/server";
import { getOrganizationSummaries } from "../../../lib/organizations";

export async function GET() {
  const organizations = await getOrganizationSummaries();

  return NextResponse.json({ organizations });
}
