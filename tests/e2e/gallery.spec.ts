import { expect, test, type Page } from "@playwright/test";

const EMPTY_STATE_MESSAGE = "Pronto verás aquí los cortes del barbero.";
const EXPECT_TIMEOUT = 30_000;

test.use({
  actionTimeout: 30_000,
  navigationTimeout: 60_000,
});

async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const dimensions = await page.evaluate(() => ({
    contentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));

  expect(
    dimensions.contentWidth,
    `El documento mide ${dimensions.contentWidth}px y desborda el viewport de ${dimensions.viewportWidth}px`,
  ).toBeLessThanOrEqual(dimensions.viewportWidth);
}

async function expectGalleryEmptyState(page: Page): Promise<void> {
  await expect(
    page.getByRole("heading", { name: "Cortes", exact: true }),
  ).toBeVisible({ timeout: EXPECT_TIMEOUT });
  await expect(
    page.getByText(EMPTY_STATE_MESSAGE, { exact: true }),
  ).toBeVisible();
}

test("la galería muestra el estado vacío cuando no hay cortes", async ({
  page,
}) => {
  await page.goto("/cortes");
  await expectGalleryEmptyState(page);
});

test.describe("viewport móvil de 360 px", () => {
  test.use({ viewport: { width: 360, height: 800 } });

  test("la galería no desborda horizontalmente", async ({ page }) => {
    await page.goto("/cortes");
    await expectGalleryEmptyState(page);
    expect(page.viewportSize()?.width).toBe(360);
    await expectNoHorizontalOverflow(page);
  });
});
