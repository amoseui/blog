import { getViteConfig } from "astro/config";
import { defineConfig } from "vitest/config";

export default getViteConfig(
  defineConfig({
    test: {
      globalSetup: "./vitest.global-setup.ts",
      include: ["src/**/*.test.ts", "internal/verification/**/*.test.ts"],
      // The first content render loads Astro's image assets on each worker.
      testTimeout: 15_000,
    },
  }),
);
