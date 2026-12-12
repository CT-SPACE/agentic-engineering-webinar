/**
 * Date-based unlocking is intentionally OFF for the workshop demo.
 *
 * Toggle it at runtime from the browser console:
 *   localStorage.setItem("dateLock", "1"); location.reload()   // enable
 *   localStorage.removeItem("dateLock"); location.reload()     // disable
 */
export const DATE_LOCK_ENABLED = false;

export const DAYS = 24;

const DATE_LOCK_OVERRIDE_KEY = "dateLock";

export function isDateLockEnabled(): boolean {
	try {
		const override = localStorage.getItem(DATE_LOCK_OVERRIDE_KEY);
		if (override === "1") return true;
		if (override === "0") return false;
	} catch {
		// Storage may be unavailable (private mode, blocked cookies) – use the default.
	}
	return DATE_LOCK_ENABLED;
}
