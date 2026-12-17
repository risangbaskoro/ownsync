import { bindings, defineConfig, exports } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .dev.vars.example. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "ownsync",
		compatibilityDate: "2026-03-02",
		entrypoint: "src/index.ts",
		env: {
			VAULT: bindings.durableObject({
				/**
				 * cf migrate: `VAULT` binds to `Vault`, which this Worker exports. Use `exports.Vault` from `cloudflare:workers` (or `ctx.exports.Vault`) instead: it's typed, and in a Preview it stays inside the Preview. Then remove `VAULT` from `worker.env`.
				 * @see https://developers.cloudflare.com/workers/runtime-apis/context/#exports
				 */
				worker: "ownsync",
				exportName: "Vault",
			}),
			PAIRING: bindings.durableObject({
				/**
				 * cf migrate: `PAIRING` binds to `Pairing`, which this Worker exports. Use `exports.Pairing` from `cloudflare:workers` (or `ctx.exports.Pairing`) instead: it's typed, and in a Preview it stays inside the Preview. Then remove `PAIRING` from `worker.env`.
				 * @see https://developers.cloudflare.com/workers/runtime-apis/context/#exports
				 */
				worker: "ownsync",
				exportName: "Pairing",
			}),
			OWNER: bindings.durableObject({
				/**
				 * cf migrate: `OWNER` binds to `Owner`, which this Worker exports. Use `exports.Owner` from `cloudflare:workers` (or `ctx.exports.Owner`) instead: it's typed, and in a Preview it stays inside the Preview. Then remove `OWNER` from `worker.env`.
				 * @see https://developers.cloudflare.com/workers/runtime-apis/context/#exports
				 */
				worker: "ownsync",
				exportName: "Owner",
			}),
			CF_VERSION_METADATA: bindings.versionMetadata(),
		},
		exports: {
			Vault: exports.durableObject({
				storage: "sqlite",
			}),
			Pairing: exports.durableObject({
				storage: "sqlite",
			}),
			Owner: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
