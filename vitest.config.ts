import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "happy-dom",
    setupFiles: ["test-setup.ts"],
    // Workaround for testing-librarry/react-testing-library#1197
    fakeTimers: { shouldAdvanceTime: true },
  },
});
