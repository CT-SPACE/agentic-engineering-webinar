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
 * Date-based unlocking without a fixed order: every door up to the number of
 * unlocked days is playable, regardless of whether earlier doors are solved.
 */
export function getDoorStatus(
	day: number,
	solved: ReadonlySet<number>,
	unlockedDayCount: number,
): DoorStatus {
	if (solved.has(day)) return "solved";
	return day <= unlockedDayCount ? "open" : "locked";
}

/** First playable, unsolved door – used to move focus after closing a dialog. */
export function firstOpenDay(
	solved: ReadonlySet<number>,
	unlockedDayCount: number,
): number | null {
	for (let day = 1; day <= unlockedDayCount; day += 1) {
		if (!solved.has(day)) return day;
	}
	return null;
}
