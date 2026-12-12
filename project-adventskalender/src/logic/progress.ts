import type { DoorStatus } from "../types";

/**
 * Creates a shuffled display order for the given days (Fisher–Yates).
 * The order is persisted by the caller so it stays stable per playthrough.
 */
export function createOrder(days: number[], random: () => number = Math.random): number[] {
	const order = [...days];
	for (let i = order.length - 1; i > 0; i -= 1) {
		const j = Math.floor(random() * (i + 1));
		[order[i], order[j]] = [order[j], order[i]];
	}
	return order;
}

export function isOrderValid(order: unknown, days: number[]): order is number[] {
	if (!Array.isArray(order) || order.length !== days.length) return false;
	const expected = new Set(days);
	return order.every((day) => expected.has(day)) && new Set(order).size === order.length;
}

/**
 * Sequential unlocking: a door is playable only when every lower-numbered
 * door has been solved.
 */
export function nextPlayableDay(solved: ReadonlySet<number>, days: number[]): number | null {
	const sorted = [...days].sort((a, b) => a - b);
	for (const day of sorted) {
		if (!solved.has(day)) return day;
	}
	return null;
}

export function getDoorStatus(
	day: number,
	solved: ReadonlySet<number>,
	days: number[],
): DoorStatus {
	if (solved.has(day)) return "solved";
	return nextPlayableDay(solved, days) === day ? "open" : "locked";
}
