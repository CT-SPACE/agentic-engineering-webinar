import { expect, test, type Page } from "@playwright/test";
import { questionFor } from "./helpers";

/** Opens a clean calendar at a fixed date (12 Dec 2026 by default). */
async function openCalendar(page: Page, isoDate = "2026-12-12T12:00:00"): Promise<void> {
	await page.clock.setFixedTime(new Date(isoDate));
	await page.goto("/");
	await page.evaluate(() => localStorage.clear());
	await page.reload();
}

async function solveDoor(page: Page, day: number): Promise<void> {
	const question = questionFor(day);
	await page.locator(`[data-day="${day}"]`).click();
	await page
		.getByRole("button", { name: question.options[question.correctIndex], exact: true })
		.click();
	await expect(page.locator(".overlay")).toBeHidden({ timeout: 5000 });
}

test("today (12 Dec) unlocks doors 1–12 in any order", async ({ page }) => {
	await openCalendar(page);

	await expect(page.locator(".door--open")).toHaveCount(12);
	await expect(page.locator(".door--locked")).toHaveCount(12);
	await expect(
		page.getByRole("button", { name: "Türchen 12 – bereit zum Öffnen" }),
	).toBeVisible();
	await expect(page.getByRole("button", { name: "Türchen 13 – verriegelt" })).toBeVisible();
	// Only solved doors get a distinct look – no "today" or open-door highlight.
	await expect(page.locator(".door--today")).toHaveCount(0);
	await expect(page.locator(".door__today")).toHaveCount(0);

	// Future doors are disabled but visually identical to playable ones.
	const futureDoor = page.locator('[data-day="13"]');
	await expect(futureDoor).toBeDisabled();
	await expect(futureDoor).toHaveText("13");

	const visual = (selector: string) =>
		page.locator(selector).evaluate((element) => {
			const style = getComputedStyle(element);
			return {
				background: style.backgroundColor,
				color: style.color,
				borderStyle: style.borderStyle,
				borderColor: style.borderColor,
				opacity: style.opacity,
			};
		});
	expect(await visual('[data-day="13"]')).toEqual(await visual('[data-day="12"]'));
});

test("a wrong answer keeps the door open and the progress unchanged", async ({ page }) => {
	await openCalendar(page);
	const question = questionFor(1);
	const wrongIndex = question.correctIndex === 0 ? 1 : 0;

	await page.locator('[data-day="1"]').click();
	await page.getByRole("button", { name: question.options[wrongIndex], exact: true }).click();

	await expect(page.getByText("Das war leider nicht richtig")).toBeVisible();
	await expect(page.getByText("0 von 12 verfügbaren Türchen geöffnet")).toBeVisible();

	await page.keyboard.press("Escape");
	await expect(
		page.getByRole("button", { name: "Türchen 1 – bereit zum Öffnen" }),
	).toBeVisible();
});

test("a correct answer marks the door as solved without unlocking anything else", async ({
	page,
}) => {
	await openCalendar(page);
	const question = questionFor(1);

	await page.locator('[data-day="1"]').click();
	await page
		.getByRole("button", { name: question.options[question.correctIndex], exact: true })
		.click();

	await expect(page.locator(".snow-star")).toBeVisible();
	await expect(page.getByText("1 von 12 verfügbaren Türchen geöffnet")).toBeVisible();

	await expect(page.locator(".overlay")).toBeHidden({ timeout: 5000 });
	await expect(page.getByRole("button", { name: "Türchen 1 – gelöst" })).toBeVisible();
	await expect(page.locator(".door--open")).toHaveCount(11);
	await expect(
		page.getByRole("button", { name: "Türchen 6 – bereit zum Öffnen" }),
	).toBeVisible();
});

test("doors can be solved in any order", async ({ page }) => {
	await openCalendar(page);

	await solveDoor(page, 5);

	await expect(page.getByRole("button", { name: "Türchen 5 – gelöst" })).toBeVisible();
	await expect(
		page.getByRole("button", { name: "Türchen 1 – bereit zum Öffnen" }),
	).toBeVisible();
	await expect(page.getByText("1 von 12 verfügbaren Türchen geöffnet")).toBeVisible();
});

test("progress and shuffled order survive a reload", async ({ page }) => {
	await openCalendar(page);
	const orderBefore = await page.locator(".door").evaluateAll((doors) =>
		doors.map((door) => (door as HTMLElement).dataset.day),
	);

	await solveDoor(page, 1);
	await page.reload();

	await expect(page.getByRole("button", { name: "Türchen 1 – gelöst" })).toBeVisible();
	const orderAfter = await page.locator(".door").evaluateAll((doors) =>
		doors.map((door) => (door as HTMLElement).dataset.day),
	);
	expect(orderAfter).toEqual(orderBefore);
});

test("reset clears the progress", async ({ page }) => {
	await openCalendar(page);

	await solveDoor(page, 1);

	page.on("dialog", (dialog) => dialog.accept());
	await page.getByRole("button", { name: "Fortschritt zurücksetzen" }).click();

	await expect(
		page.getByRole("button", { name: "Türchen 1 – bereit zum Öffnen" }),
	).toBeVisible();
	await expect(page.getByText("0 von 12 verfügbaren Türchen geöffnet")).toBeVisible();
});

test("a solved door can be reopened: star, then the original question", async ({ page }) => {
	await openCalendar(page);
	const question = questionFor(1);

	await solveDoor(page, 1);

	await page.locator('[data-day="1"]').click();
	await expect(page.locator(".snow-star")).toBeVisible();
	await expect(page.getByText(question.reward)).toBeVisible();

	await page.locator(".snow-star").click();
	await expect(page.getByRole("heading", { name: question.question })).toBeVisible();
	await expect(
		page.getByText(`Richtige Antwort: ${question.options[question.correctIndex]}`),
	).toBeVisible();
});

test.describe("date-based unlocking", () => {
	const cases = [
		{ date: "2026-11-30T12:00:00", open: 0, locked: 24, label: "30. November" },
		{ date: "2026-12-01T12:00:00", open: 1, locked: 23, label: "1. Dezember" },
		{ date: "2026-12-24T12:00:00", open: 24, locked: 0, label: "24. Dezember" },
		{ date: "2027-01-05T12:00:00", open: 24, locked: 0, label: "5. Januar" },
	];

	for (const testCase of cases) {
		test(`unlocks the expected doors on ${testCase.label}`, async ({ page }) => {
			await openCalendar(page, testCase.date);
			await expect(page.locator(".door--open")).toHaveCount(testCase.open);
			await expect(page.locator(".door--locked")).toHaveCount(testCase.locked);
		});
	}

	test("shows a hint outside the season", async ({ page }) => {
		await openCalendar(page, "2026-11-30T12:00:00");
		await expect(
			page.getByText("Der Kalender startet am 1. Dezember"),
		).toBeVisible();
		await expect(page.locator(".door--today")).toHaveCount(0);
	});

	test("the console override unlocks all doors", async ({ page }) => {
		await openCalendar(page, "2026-11-30T12:00:00");
		await page.evaluate(() => localStorage.setItem("unlockAll", "1"));
		await page.reload();
		await expect(page.locator(".door--open")).toHaveCount(24);
	});
});
