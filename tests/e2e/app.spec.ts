import { expect, test } from "@playwright/test";

test("home page and organizations route are reachable", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "A repository structure that can survive real product growth." })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Open organizations" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();

  await page.getByRole("link", { name: "Open organizations" }).click();
  await expect(page).toHaveURL(/\/organizations$/);
  await expect(
    page.getByRole("heading", { name: "Organizations and membership are now wired into the app." })
  ).toBeVisible();
  await expect(page.getByText("Acme B2B")).toBeVisible();
  await expect(page.getByText("Members: 1")).toBeVisible();

  await page.getByRole("link", { name: "View organization" }).click();
  await expect(page.getByRole("table", { name: "Members of Acme B2B" })).toBeVisible();
  await expect(page.getByRole("cell", { name: "admin@acme.test" })).toBeVisible();
});

test("health route returns a healthy payload", async ({ request }) => {
  const response = await request.get("/api/health");

  expect(response.ok()).toBeTruthy();
  const payload = await response.json();

  expect(payload.ok).toBe(true);
  expect(payload.service).toBe("b2b");
  expect(typeof payload.timestamp).toBe("string");
});

test("unknown routes provide recovery navigation", async ({ page }) => {
  await page.goto("/organizations/missing");

  await expect(page.getByRole("heading", { name: "We couldn’t find that page" })).toBeVisible();
  await expect(page.getByRole("link", { name: "View organizations" })).toBeVisible();
});

test("design system preview exposes accessible component states", async ({ page }) => {
  await page.goto("/design-system");

  await expect(page.getByRole("heading", { name: "Actions and feedback" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Save changes" })).toBeVisible();
  await expect(page.getByRole("alert")).toContainText("We could not remove this member");
  await expect(page.getByLabel("Member email").first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "No members yet" })).toBeVisible();
  await page.getByRole("tab", { name: "Members" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Manage membership and roles");
});
