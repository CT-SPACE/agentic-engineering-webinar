import { getDoorStatus } from "../logic/progress";
import type { DoorStatus } from "../types";

/** Decorative size pattern so the grid looks like a real advent calendar. */
const SLOT_CLASSES: Record<number, string> = {
	2: "door--wide",
	7: "door--tall",
	14: "door--wide",
};

const STATUS_TEXT: Record<DoorStatus, string> = {
	locked: "verriegelt",
	open: "bereit zum Öffnen",
	solved: "gelöst",
};

export interface CalendarOptions {
	order: number[];
	solved: ReadonlySet<number>;
	unlockedDayCount: number;
	onDoorClick: (day: number) => void;
}

export function renderCalendar(
	container: HTMLElement,
	{ order, solved, unlockedDayCount, onDoorClick }: CalendarOptions,
): void {
	container.replaceChildren();

	for (const [slotIndex, day] of order.entries()) {
		const status = getDoorStatus(day, solved, unlockedDayCount);

		const button = document.createElement("button");
		button.type = "button";
		button.className = `door door--${status}`;
		button.dataset.day = String(day);
		button.setAttribute("aria-label", `Türchen ${day} – ${STATUS_TEXT[status]}`);

		if (day === 24) button.classList.add("door--big");
		const slotClass = SLOT_CLASSES[slotIndex];
		if (slotClass) button.classList.add(slotClass);

		// Future doors look exactly like playable ones – they are just disabled.
		if (status === "locked") button.disabled = true;

		const number = document.createElement("span");
		number.className = "door__number";
		number.textContent = String(day);

		const icon = document.createElement("span");
		icon.className = "door__icon";
		icon.setAttribute("aria-hidden", "true");
		icon.textContent = status === "solved" ? "★" : "";

		button.append(number, icon);

		button.addEventListener("click", () => {
			if (status === "locked") return;
			onDoorClick(day);
		});
		container.append(button);
	}
}
