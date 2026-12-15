import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { dictionaries, languages, type Language } from "../src/i18n";

const browserLocales: Record<Language, string> = {
  fr: "fr-FR",
  en: "en-US",
};

async function expectNoAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
}

/** Makes the browser behave as if it had no WebGL at all. */
async function disableWebGL(page: Page) {
  await page.addInitScript(() => {
    const getContext = Reflect.get(
      HTMLCanvasElement.prototype,
      "getContext",
    ) as (...args: unknown[]) => unknown;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value(this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
        if (type.startsWith("webgl")) return null;
        return Reflect.apply(getContext, this, [type, ...rest]);
      },
    });
  });
}

for (const language of languages) {
  test.describe(`studio (${language})`, () => {
    test.use({ locale: browserLocales[language] });

    const t = dictionaries[language];

    test("renders the scene with WebGL, hidden from assistive technologies", async ({
      page,
    }) => {
      await page.goto("/");

      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await expect(page).toHaveTitle(t.pageTitle);
      await expect(page.getByRole("status")).toHaveText(t.sceneReady);

      const canvas = page.locator("canvas");
      await expect(canvas).toBeVisible();
      // The WebGL context really exists, headless Chromium included.
      expect(
        await canvas.evaluate(
          (element: HTMLCanvasElement) => element.getContext("webgl2") !== null,
        ),
      ).toBe(true);
      // Hidden from assistive technologies and out of the tab order.
      await expect(
        canvas.locator("xpath=ancestor-or-self::*[@aria-hidden='true']"),
      ).toHaveCount(1);
      await expect(canvas).not.toHaveAttribute("tabindex");
    });

    test("carries the heading and the room description in HTML", async ({
      page,
    }) => {
      await page.goto("/");

      const main = page.getByRole("main");
      await expect(main.getByRole("heading", { level: 1 })).toHaveText(
        t.heading,
      );
      await expect(main.getByText(t.sceneDescription)).toBeAttached();
    });

    test("has no WCAG 2.2 A/AA violations", async ({ page }) => {
      await page.goto("/");
      await expect(page.getByRole("status")).toHaveText(t.sceneReady);

      await expectNoAxeViolations(page);
    });

    test.describe("without WebGL", () => {
      test.beforeEach(async ({ page }) => {
        await disableWebGL(page);
      });

      test("shows the message and no canvas", async ({ page }) => {
        await page.goto("/");

        const status = page.getByRole("status");
        await expect(status).toHaveText(t.sceneUnavailable);
        await expect(status).toBeVisible();
        await expect(page.locator("canvas")).toHaveCount(0);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(
          t.heading,
        );
      });

      test("has no WCAG 2.2 A/AA violations", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("status")).toHaveText(t.sceneUnavailable);

        await expectNoAxeViolations(page);
      });
    });
  });
}
