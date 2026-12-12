export const DAYS = 24;

/**
 * Console override to unlock all doors for demos and tests:
 *   localStorage.setItem("unlockAll", "1"); location.reload()
 *   localStorage.removeItem("unlockAll"); location.reload()
 */
const UNLOCK_ALL_KEY = "unlockAll";

function isUnlockAllEnabled(): boolean {
	try {
		return localStorage.getItem(UNLOCK_ALL_KEY) === "1";
	} catch {
		return false;
	}
}

/**
 * Number of doors playable today: in December, every door up to today's date.
 * Outside December no door is open yet. Doors are not sequential – each open
 * door can be solved in any order.
 */
export function getUnlockedDayCount(now: Date = new Date()): number {
	if (isUnlockAllEnabled()) return DAYS;
	const month = now.getMonth();
	if (month === 11) return Math.min(now.getDate(), DAYS);
	// January: the season is over, every door has had its day.
	if (month === 0) return DAYS;
	return 0;
}

