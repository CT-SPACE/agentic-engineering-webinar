import { getUnlockedDayCount } from "../config";
import { days, questionsByDay } from "../data";
import { firstOpenDay } from "../logic/progress";
import { loadProgress, resetProgress, saveProgress } from "../logic/storage";
import type { Progress } from "../types";
import { renderCalendar } from "./calendar";
import { openDoorDialog } from "./dialog";

export function createApp(root: HTMLElement): void {
	let progress: Progress = loadProgress(days);
	const unlockedDayCount = getUnlockedDayCount();

	const page = document.createElement("div");
	page.className = "page";

	const hero = document.createElement("header");
	hero.className = "hero";

	const eyebrow = document.createElement("p");
	eyebrow.className = "hero__eyebrow";
	eyebrow.textContent = "24 Türchen · ein Wintermärchen";

	const title = document.createElement("h1");
	title.className = "hero__title";
	title.textContent = "Adventskalender";

	const lead = document.createElement("p");
	lead.className = "hero__lead";
	lead.textContent =
		"Jeden Tag öffnet sich ein neues Türchen. Alle bisherigen Türchen sind spielbar – in beliebiger Reihenfolge.";

	const status = document.createElement("p");
	status.className = "hero__status";
	status.setAttribute("role", "status");
	status.setAttribute("aria-live", "polite");

	hero.append(eyebrow, title, lead, status);

	const calendar = document.createElement("main");
	calendar.className = "calendar";
	calendar.id = "calendar";

	const footer = document.createElement("footer");
	footer.className = "footer";

	const resetButton = document.createElement("button");
	resetButton.type = "button";
	resetButton.className = "button button--ghost";
	resetButton.textContent = "Fortschritt zurücksetzen";
	resetButton.addEventListener("click", () => {
		if (!window.confirm("Möchtest du wirklich den gesamten Fortschritt zurücksetzen?")) {
			return;
		}
		progress = resetProgress(days);
		render();
	});

	footer.append(resetButton);
	page.append(hero, calendar, footer);
	root.replaceChildren(page);

	function render(): void {
		const solved = new Set(progress.solved);

		if (unlockedDayCount === 0) {
			status.textContent = "Der Kalender startet am 1. Dezember – schau bald wieder vorbei!";
		} else if (solved.size >= unlockedDayCount) {
			status.textContent = `Alle ${unlockedDayCount} verfügbaren Türchen geöffnet – bis morgen! ★`;
		} else {
			status.textContent = `${solved.size} von ${unlockedDayCount} verfügbaren Türchen geöffnet`;
		}

		renderCalendar(calendar, {
			order: progress.order,
			solved,
			unlockedDayCount,
			onDoorClick: openDoor,
		});
	}

	function openDoor(day: number): void {
		const question = questionsByDay.get(day);
		if (!question) return;

		openDoorDialog({
			question,
			solved: progress.solved.includes(day),
			onSolved: () => {
				if (!progress.solved.includes(day)) {
					progress.solved.push(day);
					progress.solved.sort((a, b) => a - b);
					saveProgress(progress);
				}
				render();
			},
			onClosed: () => {
				const next = firstOpenDay(new Set(progress.solved), unlockedDayCount);
				if (next !== null) {
					calendar.querySelector<HTMLButtonElement>(`[data-day="${next}"]`)?.focus();
				}
			},
		});
	}

	render();
}
