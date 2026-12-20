import { bindings, defineConfig, exports } from "cf/config";

import * as entrypoint from "./src/worker" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "portfolio",
    compatibilityDate: "2026-09-10",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint,
    workersDev: true,
    previewUrls: true,
    observability: {
      enabled: true,
      headSamplingRate: 1,
      redactQueryString: false,
      logs: {
        enabled: true,
        invocationLogs: true,
        headSamplingRate: 1,
        persist: true,
      },
      traces: {
        enabled: true,
        headSamplingRate: 1,
        persist: true,
      },
      issues: {
        enabled: true,
      },
    },
    cache: {
      enabled: true,
    },
    env: {
      WEBSITE_URL: bindings.text("https://obifortune.com"),
      PUBLIC_SANITY_VISUAL_EDITING_ENABLED: bindings.json(false),
      PUBLIC_SANITY_API_PROJECT_ID: bindings.text("gtsyvuts"),
      PUBLIC_SANITY_API_DATASET: bindings.text("production"),
      PUBLIC_SANITY_API_VERSION: bindings.text("2022-03-07"),
      PUBLIC_POSTHOG_API_KEY: bindings.text(
        "phc_tsOUKsYrGpDKtq0LDG4uWzav1y8TwkHLRVadr8TIrv6",
      ),
      PUBLIC_POSTHOG_API_HOST: bindings.text("https://p.obifortune.com"),
      PUBLIC_POSTHOG_UI_HOST: bindings.text("https://us.posthog.com"),
      LASTFM_USER: bindings.text("obifortune"),
      LASTFM_API_KEY: bindings.secret(),
      PSN_NPSSO: bindings.secret(),
      SANITY_REVALIDATE_SECRET: bindings.secret(),
      SANITY_API_READ_TOKEN: bindings.secret(),
      ASSETS: bindings.assets(),
    },
    exports: {
      PsnAuth: exports.durableObject({
        storage: "sqlite",
      }),
    },
  },
});
