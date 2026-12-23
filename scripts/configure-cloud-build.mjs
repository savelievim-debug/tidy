import { readFileSync, writeFileSync } from "node:fs";
import { prepareWranglerConfig } from "./wrangler-config.mjs";

const accountId = process.env.TIDY_ACCOUNT_ID || process.env.CLOUDFLARE_ACCOUNT_ID;
const databaseId = process.env.TIDY_D1_ID;
const imagesId = process.env.TIDY_KV_ID;
if (!/^[a-f0-9]{32}$/i.test(accountId || "") || !/^[a-f0-9-]{36}$/i.test(databaseId || "") || !/^[a-f0-9]{32}$/i.test(imagesId || "")) {
  throw new Error("Set TIDY_ACCOUNT_ID, TIDY_D1_ID and TIDY_KV_ID in the Cloudflare build environment.");
}
const config = prepareWranglerConfig(readFileSync("wrangler.jsonc", "utf8"), { accountId, databaseId, imagesId });
writeFileSync("wrangler.jsonc", config);
console.log("Configured Cloudflare bindings for this deployment.");
