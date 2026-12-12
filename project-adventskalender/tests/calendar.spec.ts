import { expect, test } from "@playwright/test";
import { questionFor } from "./helpers";

test.beforeEach(async ({ page }) => {
	await page.goto("/");
	await page.evaluate(() => localStorage.clear());
	await page.reload();
});

test("initially only the first door is playable", async ({ page }) => {
	await expect(page.locator(".door--open")).toHaveCount(1);
	await expect(page.locator(".door--locked")).toHaveCount(23);
	await expect(page.getByRole("button", { name: "Türchen 1 – bereit zum Öffnen" })).toBeVisible();
});

test("a wrong answer keeps the door open and the next door locked", async ({ page }) => {
	const question = questionFor(1);
	const wrongIndex = question.correctIndex === 0 ? 1 : 0;

	await page.locator('[data-day="1"]').click();
	await page.getByRole("button", { name: question.options[wrongIndex], exact: true }).click();

	await expect(page.getByText("Das war leider nicht richtig")).toBeVisible();
	await expect(page.locator(".door--open")).toHaveCount(1);

	await page.keyboard.press("Escape");
	await expect(page.getByRole("button", { name: "Türchen 1 – bereit zum Öffnen" })).toBeVisible();
	await expect(page.getByRole("button", { name: "Türchen 2 – verriegelt" })).toBeVisible();
});

test("a correct answer marks the door as solved and unlocks the next one", async ({ page }) => {
	const question = questionFor(1);

	await page.locator('[data-day="1"]').click();
	await page.getByRole("button", { name: question.options[question.correctIndex], exact: true }).click();

	await expect(page.locator(".snow-star")).toBeVisible();
	await expect(page.getByText("1 von 24 Türchen geöffnet")).toBeVisible();

	await expect(page.locator(".overlay")).toBeHidden({ timeout: 5000 });
	await expect(page.getByRole("button", { name: "Türchen 1 – gelöst" })).toBeVisible();
	await expect(page.getByRole("button", { name: "Türchen 2 – bereit zum Öffnen" })).toBeVisible();
});

test("progress and shuffled order survive a reload", async ({ page }) => {
	const question = questionFor(1);
	const orderBefore = await page.locator(".door").evaluateAll((doors) =>
		doors.map((door) => (door as HTMLElement).dataset.day),
	);

	await page.locator('[data-day="1"]').click();
	await page.getByRole("button", { name: question.options[question.correctIndex], exact: true }).click();
	await expect(page.locator(".overlay")).toBeHidden({ timeout: 5000 });

	await page.reload();

	await expect(page.getByRole("button", { name: "Türchen 1 – gelöst" })).toBeVisible();
	const orderAfter = await page.locator(".door").evaluateAll((doors) =>
		doors.map((door) => (door as HTMLElement).dataset.day),
	);
	expect(orderAfter).toEqual(orderBefore);
});

test("reset clears the progress", async ({ page }) => {
	const question = questionFor(1);

	await page.locator('[data-day="1"]').click();
	await page.getByRole("button", { name: question.options[question.correctIndex], exact: true }).click();
	await expect(page.locator(".overlay")).toBeHidden({ timeout: 5000 });

	page.on("dialog", (dialog) => dialog.accept());
	await page.getByRole("button", { name: "Fortschritt zurücksetzen" }).click();

	await expect(page.getByRole("button", { name: "Türchen 1 – bereit zum Öffnen" })).toBeVisible();
	await expect(page.getByText("0 von 24 Türchen geöffnet")).toBeVisible();
});

test("a solved door can be reopened: star, then the original question", async ({ page }) => {
	const question = questionFor(1);

	await page.locator('[data-day="1"]').click();
	await page.getByRole("button", { name: question.options[question.correctIndex], exact: true }).click();
	await expect(page.locator(".overlay")).toBeHidden({ timeout: 5000 });

	await page.locator('[data-day="1"]').click();
	await expect(page.locator(".snow-star")).toBeVisible();
	await expect(page.getByText(question.reward)).toBeVisible();

	await page.locator(".snow-star").click();
	await expect(page.getByRole("heading", { name: question.question })).toBeVisible();
	await expect(page.getByText(`Richtige Antwort: ${question.options[question.correctIndex]}`)).toBeVisible();
});
