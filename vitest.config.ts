import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		testTimeout: 30000,
		hookTimeout: 30000,
		// Day suites are exported and run through Problems/Advent-Of-Code-26/aoc.test.ts
		exclude: [...configDefaults.exclude, "Problems/Advent-Of-Code-26/*/day*.test.ts"],
	},
});
