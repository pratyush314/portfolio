import { test, expect } from "@playwright/test";
import { projects } from "../constants/projects";
import { profile } from "../constants/profile";
for (const width of [
  320, 360, 375, 390, 414, 600, 768, 820, 1024, 1280, 1440, 1920, 2560,
]) {
  test("Portfolio width " + width, async ({ page }) => {
    const media: string[] = [];
    page.on("request", (req) => {
      if (req.resourceType() === "media") media.push(req.url());
    });
    await page.setViewportSize({ width, height: width === 820 ? 390 : 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      profile.name,
    );
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await expect(page.locator("#work article")).toHaveCount(projects.length);
    for (const control of await page.locator("summary").all())
      await control.click();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    for (const item of projects.filter((p) => p.repo)) {
      await expect(
        page.locator('#work a[href="' + item.repo + '"]'),
      ).toHaveCount(1);
    }
    expect(media).toEqual([]);
  });
}
