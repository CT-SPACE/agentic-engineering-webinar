import type { Progress } from "../types";
import { createOrder, isOrderValid } from "./progress";

const STORAGE_KEY = "adventskalender.progress.v1";

function createProgress(days: number[]): Progress {
	return {
		version: 1,
		solved: [],
		order: createOrder(days),
	};
}

function parseProgress(raw: string | null, days: number[]): Progress | null {
	if (!raw) return null;
	let parsed: unknown;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return null;
	}
	if (typeof parsed !== "object" || parsed === null) return null;

	const candidate = parsed as Partial<Progress>;
	const validDays = new Set(days);
	const solved = Array.isArray(candidate.solved)
		? candidate.solved.filter(
				(day): day is number => Number.isInteger(day) && validDays.has(day),
			)
		: [];

	return {
		version: 1,
		solved: [...new Set(solved)],
		order: isOrderValid(candidate.order, days) ? candidate.order : createOrder(days),
	};
}

export function loadProgress(days: number[]): Progress {
	try {
		const stored = parseProgress(localStorage.getItem(STORAGE_KEY), days);
		if (stored) return stored;
	} catch {
		// Storage unavailable – fall back to a fresh, in-memory progress.
	}
	return createProgress(days);
}

export function saveProgress(progress: Progress): void {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
	} catch {
		// Non-fatal: the game keeps working without persistence.
	}
}

export function resetProgress(days: number[]): Progress {
	try {
		localStorage.removeItem(STORAGE_KEY);
	} catch {
		// Ignore storage errors.
	}
	return createProgress(days);
}
