import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { dictionaries, languages, type Language } from "../src/i18n";

const browserLocales: Record<Language, string> = {
  fr: "fr-FR",
  en: "en-US",
};

for (const language of languages) {
  test.describe(`waiting page (${language})`, () => {
    test.use({ locale: browserLocales[language] });

    const t = dictionaries[language];

    test("shows the dictionary texts", async ({ page }) => {
      await page.goto("/");

      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await expect(page).toHaveTitle(t.pageTitle);
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        t.heading,
      );
      await expect(page.getByRole("main").getByRole("paragraph")).toHaveText(
        t.underConstruction,
      );
    });

    test("has no WCAG 2.2 A/AA violations", async ({ page }) => {
      await page.goto("/");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });
}
