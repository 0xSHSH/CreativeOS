import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
test("create, edit, reload, export, delete", async ({ page }, info) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByText("Browser storage")).toBeVisible();
  await page.screenshot({ path: info.outputPath("desktop.png") });
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  await page
    .getByLabel("Project brief")
    .fill('Make a blue 3s film called "Drift"');
  await click("Create project");
  await expect(page.getByLabel("Project title")).toHaveValue("Drift");
  await page.getByLabel("Scene 2").fill("Cross the tide");
  await click("Save changes");
  await expect(page.getByText("Project saved")).toBeVisible();
  await page.reload();
  await page.getByText("Drift", { exact: true }).click();
  await expect(page.getByLabel("Scene 2")).toHaveValue("Cross the tide");
  page.on("dialog", (d) => d.accept());
  for (const [format, signature] of Object.entries({
    JSON: "{",
    SVG: "<svg",
    PNG: "PNG",
    WAV: "RIFF",
    HTML: "<!doctype",
    MP4: "ftyp",
  })) {
    const download = page.waitForEvent("download", { timeout: 15000 });
    await click(format);
    const path = await (await download).path();
    const b = await readFile(path);
    expect(b.subarray(0, 20).toString()).toContain(signature);
    if (format === "JSON")
      expect(JSON.parse(b)).toMatchObject({
        title: "Drift",
        duration: 3,
        scenes: ["Drift", "Cross the tide", "Explore Drift"],
      });
    if (format === "MP4")
      expect(
        Number(
          execFileSync("ffprobe", [
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "csv=p=0",
            path,
          ]),
        ),
      ).toBeCloseTo(3, 1);
  }
  await click("Delete project");
  await expect(page.getByText("Start your first project")).toBeVisible();
  await click("Export center");
  await expect(page.getByText("Ready", { exact: true })).toHaveCount(6);
  expect(errors).toEqual([]);
});
test("mobile menu, game interaction", async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByText("Browser storage")).toBeVisible();
  await page.screenshot({
    path: info.outputPath("mobile.png"),
    fullPage: true,
  });
  expect(
    await page.evaluate(() => document.body.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.getByLabel("Menu", { exact: true }).click();
  await page.getByText("Game studio").click();
  await page.getByLabel("Project brief").fill("Hit targets for 5 seconds");
  await page.getByText("Create project").click();
  const frame = page.frameLocator("iframe");
  await frame.getByText("Start game").click();
  await frame.getByLabel("Hit dot").click();
  await expect(frame.getByText(/1 hits/)).toBeVisible();
});
test("Velocity loads actual GLB, pauses and switches finish", async ({
  page,
}, info) => {
  const model = page.waitForResponse((r) => r.url().endsWith("/velocity.glb"));
  await page.goto("/velocity");
  expect((await model).ok()).toBeTruthy();
  await page.getByText("Pause spin").click();
  await expect(page.getByText("Resume spin")).toBeVisible();
  await expect(page.locator("canvas")).toBeVisible();
  await page.waitForTimeout(1300);
  await page.screenshot({ path: info.outputPath("velocity.png") });
  const a = await page.locator("canvas").screenshot();
  await page.getByLabel("Ocean").click();
  await page.waitForTimeout(600);
  expect(await page.locator("canvas").screenshot()).not.toEqual(a);
});
test("rejects invalid HTTP requests before rendering", async ({ request }) => {
  const data = { format: "json", project: {} };
  expect((await request.post("/api/export", { data })).status()).toBe(403);
  expect(
    (
      await request.post("/api/export", { data, headers: { "x-studio": "1" } })
    ).status(),
  ).toBe(400);
  expect((await request.put("/api/workspace", { data: {} })).status()).toBe(
    401,
  );
  const response = await request.get("/api/workspace");
  expect(response.status()).toBe(503);
  expect(response.headers()["set-cookie"]).toMatch(/httponly/i);
  expect(response.headers()["cache-control"]).toContain("no-store");
});
