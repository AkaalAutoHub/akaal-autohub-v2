import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Every page is static and /api/book is uncached, so no incremental cache is needed.
export default defineCloudflareConfig();
