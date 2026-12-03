/**
 * OpenNext adapter configuration for Cloudflare Workers.
 * @see: https://opennext.js.org/cloudflare
 * @see: https://opennext.js.org/cloudflare/caching
 *
 * Static assets cache serves prerendered pages only, no revalidation (ISR), and needs no extra
 * binding. For ISR switch to the KV or R2 incremental cache and add its binding in wrangler.jsonc.
 */

import { defineCloudflareConfig } from '@opennextjs/cloudflare/config'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
})
