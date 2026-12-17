import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
	build: {
		command: "node scripts/repo.mjs",
	},
	assetsDirectory: "./public",
});
