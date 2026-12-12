import { defineConfig } from "vite";

// The question data lives in ../backend/db.json (single source of truth),
// outside this Vite root – hence server.fs.allow.
export default defineConfig({
	server: {
		fs: {
			allow: [".."],
		},
	},
});
