import { describe, expect, it } from "vitest";
import input from "./input";
import { countAllSquares, countSquares } from "./solver";

export const dayThree = () =>
	describe("Day 3", () => {
		describe("Part One", () => {
			it("should count a single big square made of the four corners", () => {
				const inp = ["#...#", ".....", ".....", ".....", "#...#"];
				expect(countSquares(inp)).toEqual(1);
			});

			it("should find a square in a grid with many other marked fields", () => {
				const inp = ["#.###", ".##.#", "##.##", ".#.#.", ".##.#"];
				expect(countSquares(inp)).toEqual(1);
			});

			it("should count squares that are spread over the grid", () => {
				const inp = ["#...#..", ".......", "..#...#", ".......", "#...#..", ".......", "..#...#"];
				expect(countSquares(inp)).toEqual(2);
			});

			it("should count small squares next to each other", () => {
				const inp = [".##..", ".##.#", ".....", "#.##.", "..##."];
				expect(countSquares(inp)).toEqual(2);
			});

			it("should count squares of different sizes in a regular pattern", () => {
				const inp = ["#.#.#", ".....", "#.#.#", ".....", "#.#.#"];
				expect(countSquares(inp)).toEqual(5);
			});

			it("should count every possible square in a completely filled grid", () => {
				const inp = ["#####", "#####", "#####", "#####", "#####"];
				expect(countSquares(inp)).toEqual(30);
			});

			it("should return the correct number of squares for the tasks input", () => {
				expect(countSquares(input)).toEqual(343);
			});
		});

		describe("Part One - edge cases", () => {
			it("should return 0 for an empty grid", () => {
				expect(countSquares([])).toEqual(0);
			});

			it("should return 0 for a grid without any marked field", () => {
				expect(countSquares(["....", "....", "...."])).toEqual(0);
			});

			it("should return 0 for a grid with a single marked field", () => {
				expect(countSquares(["...", ".#.", "..."])).toEqual(0);
			});

			it("should return 0 for a grid with only one row", () => {
				expect(countSquares(["#####"])).toEqual(0);
			});

			it("should count the smallest possible square", () => {
				expect(countSquares(["##", "##"])).toEqual(1);
			});

			it("should not count a square with only three corners", () => {
				expect(countSquares(["#.#", "...", "#.."])).toEqual(0);
			});

			it("should not count a rectangle that is not a square", () => {
				expect(countSquares(["#..#", "....", "#..#"])).toEqual(0);
			});

			it("should not count a square that would reach outside of the grid", () => {
				expect(countSquares(["#.#", "...", "..."])).toEqual(0);
			});

			it("should not count a tilted square", () => {
				expect(countSquares([".#.", "#.#", ".#."])).toEqual(0);
			});

			it("should only count the outer square if its inside is empty", () => {
				expect(countSquares(["###", "#.#", "###"])).toEqual(1);
			});

			it("should count all squares in a filled 3x3 grid", () => {
				expect(countSquares(["###", "###", "###"])).toEqual(5);
			});

			it("should count all squares in a filled 4x4 grid", () => {
				expect(countSquares(["####", "####", "####", "####"])).toEqual(14);
			});

			it("should count squares in a filled grid that is wider than high", () => {
				expect(countSquares(["###", "###"])).toEqual(2);
			});

			it("should count squares in a filled grid that is higher than wide", () => {
				expect(countSquares(["##", "##", "##"])).toEqual(2);
			});

			it("should count squares that share corners", () => {
				expect(countSquares(["#.#.#", ".....", "#.#.#"])).toEqual(2);
			});
		});

		describe("Part Two", () => {
			it("should count squares that are rotated", () => {
				const inp = ["..#....", "....#..", ".#....#", "...#...", "#....#.", "..#....", "....#.."];
				expect(countAllSquares(inp)).toEqual(6);
			});

			it("should count a single rotated square", () => {
				const inp = [".#...", "....#", ".....", "#....", "...#."];
				expect(countAllSquares(inp)).toEqual(1);
			});

			it("should count rotated and straight squares in a grid with many other marked fields", () => {
				const inp = ["#.###", ".##.#", "##.##", ".#.#.", ".##.#"];
				expect(countAllSquares(inp)).toEqual(5);
			});

			it("should return the correct number of squares for the tasks input", () => {
				expect(countAllSquares(input)).toEqual(1413);
			});
		});

		describe("Part Two - edge cases", () => {
			it("should return 0 for an empty grid", () => {
				expect(countAllSquares([])).toEqual(0);
			});

			it("should return 0 for a grid with a single marked field", () => {
				expect(countAllSquares(["...", ".#.", "..."])).toEqual(0);
			});

			it("should still count straight squares", () => {
				expect(countAllSquares(["##", "##"])).toEqual(1);
			});

			it("should count a diamond", () => {
				expect(countAllSquares([".#.", "#.#", ".#."])).toEqual(1);
			});

			it("should count a square that is rotated by a not 45 degrees angle", () => {
				expect(countAllSquares([".#..", "...#", "#...", "..#."])).toEqual(1);
			});

			it("should count a square that is rotated in the other direction", () => {
				expect(countAllSquares(["..#.", "#...", "...#", ".#.."])).toEqual(1);
			});

			it("should not count a shape with only three corners", () => {
				expect(countAllSquares([".#.", "#.#", "..."])).toEqual(0);
			});

			it("should count the outer square and the inner diamond of a hollow 3x3 grid", () => {
				expect(countAllSquares(["###", "#.#", "###"])).toEqual(2);
			});

			it("should count the diamond additionally to the 5 straight squares in a filled 3x3 grid", () => {
				expect(countAllSquares(["###", "###", "###"])).toEqual(6);
			});

			it("should count rotated squares in a filled 4x4 grid", () => {
				expect(countAllSquares(["####", "####", "####", "####"])).toEqual(20);
			});

			it("should count rotated squares in a filled 5x5 grid", () => {
				expect(countAllSquares(["#####", "#####", "#####", "#####", "#####"])).toEqual(50);
			});

			it("should count the diamond additionally to the straight squares in a regular pattern", () => {
				expect(countAllSquares(["#.#.#", ".....", "#.#.#", ".....", "#.#.#"])).toEqual(6);
			});

			it("should count squares in a grid that is wider than high", () => {
				expect(countAllSquares(["###", "###"])).toEqual(2);
			});

			it("should count squares in a grid that is higher than wide", () => {
				expect(countAllSquares(["##", "##", "##"])).toEqual(2);
			});

			it("should never find fewer squares than part one", () => {
				[["#...#", ".....", ".....", ".....", "#...#"], [".##..", ".##.#", ".....", "#.##.", "..##."], input].forEach(
					(inp) => {
						expect(countAllSquares(inp)).toBeGreaterThanOrEqual(countSquares(inp));
					}
				);
			});
		});
	});
