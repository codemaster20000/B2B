import { expect, test } from "@playwright/test";

test("home page and organizations route are reachable", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "A repository structure that can survive real product growth." })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Open organizations" })).toBeVisible();

  await page.getByRole("link", { name: "Open organizations" }).click();
  await expect(page).toHaveURL(/\/organizations$/);
  await expect(
    page.getByRole("heading", { name: "Organizations and membership are now wired into the app." })
  ).toBeVisible();
  await expect(page.getByText("Acme B2B")).toBeVisible();
  await expect(page.getByText("Members: 1")).toBeVisible();
});

test("health route returns a healthy payload", async ({ request }) => {
  const response = await request.get("/api/health");

  expect(response.ok()).toBeTruthy();
  const payload = await response.json();

  expect(payload.ok).toBe(true);
  expect(payload.service).toBe("b2b");
  expect(typeof payload.timestamp).toBe("string");
});
