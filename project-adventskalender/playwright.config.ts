import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
	testDir: "./tests",
	fullyParallel: true,
	reporter: "list",
	use: {
		baseURL: "http://localhost:4173",
		trace: "on-first-retry",
		// Deterministic UI: no running animations while clicking.
		reducedMotion: "reduce",
	},
	webServer: {
		command: "npm run dev -- --port 4173 --strictPort",
		url: "http://localhost:4173",
		reuseExistingServer: !process.env.CI,
		timeout: 60_000,
	},
	// Use the locally installed Chrome: the sandbox used in this workshop cannot
	// execute Playwright's downloaded browser binary, but system browsers work.
	projects: [
		{ name: "chromium", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
	],
});
