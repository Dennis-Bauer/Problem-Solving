import { describe, expect, it } from "vitest";
import input from "./input";
import { moveRobot, rearrangeProgramm } from "./solver";

export const dayTwo = () =>
	describe("Day 2", () => {
		describe("Part One", () => {
			it("should count a full loop when the robot stays on the start color", () => {
				expect(moveRobot("rb")).toEqual(10);
			});

			it("should add the steps of every further instruction", () => {
				expect(moveRobot("rbv")).toEqual(11);
			});

			it("should return the correct number of steps for the tasks input", () => {
				expect(moveRobot(input)).toEqual(3895);
			});
		});

		describe("Part One - edge cases", () => {
			it("should return 0 for an empty program", () => {
				expect(moveRobot("")).toEqual(0);
			});

			it("should move one step to the next color", () => {
				expect(moveRobot("o")).toEqual(1);
			});

			it("should count a full loop (6 steps) when the same color repeats", () => {
				expect(moveRobot("rr")).toEqual(12);
			});

			it("should wrap around the ring from the last to the first color", () => {
				expect(moveRobot("vr")).toEqual(6);
			});

			it("should walk the whole ring once with one step per color", () => {
				expect(moveRobot("oygbvr")).toEqual(6);
			});
		});

		describe("Part Two", () => {
			it("should rearrange the program to the one with the most steps", () => {
				expect(rearrangeProgramm("vrvbvg")).toEqual("rvvvbg");
			});

			it("should reach 55 steps for a rearranged mixed program", () => {
				expect(moveRobot(rearrangeProgramm("groovyyoyo"))).toEqual(55);
			});

			it("should reach 103 steps for a rearranged program with three full rings", () => {
				expect(moveRobot(rearrangeProgramm("roygbvroygbvroygbv"))).toEqual(103);
			});

			it("should return the correct number of steps for the rearranged tasks input", () => {
				expect(moveRobot(rearrangeProgramm(input))).toEqual(6337);
			});
		});

		describe("Part Two - edge cases", () => {
			it("should return an empty program for an empty program", () => {
				expect(rearrangeProgramm("")).toEqual("");
			});

			it("should keep a single instruction as it is", () => {
				expect(rearrangeProgramm("o")).toEqual("o");
			});

			it("should keep a program that only repeats one color", () => {
				expect(rearrangeProgramm("oooo")).toEqual("oooo");
			});

			it("should put the start color first to get the full loop", () => {
				expect(rearrangeProgramm("vr")).toEqual("rv");
			});

			it("should reorder two instructions if that gives more steps", () => {
				expect(rearrangeProgramm("oy")).toEqual("yo");
			});

			it("should group equal colors together", () => {
				expect(rearrangeProgramm("bvbv")).toEqual("vvbb");
			});

			it("should rearrange one full ring into a descending ring", () => {
				expect(rearrangeProgramm("roygbv")).toEqual("rvbgyo");
			});

			it("should give the same result for a ring in any order", () => {
				expect(rearrangeProgramm("vbgyor")).toEqual(rearrangeProgramm("roygbv"));
			});

			it("should never need fewer steps than the original program", () => {
				["rbv", "orb", "ybo", "ov", "ooyy", "groovyyoyo"].forEach((program) => {
					expect(moveRobot(rearrangeProgramm(program))).toBeGreaterThanOrEqual(moveRobot(program));
				});
			});

			it("should only reorder the instructions and keep all of them", () => {
				const sortLetters = (program: string) => program.split("").sort().join("");

				["rbv", "orb", "ybo", "groovyyoyo", input].forEach((program) => {
					expect(sortLetters(rearrangeProgramm(program))).toEqual(sortLetters(program));
				});
			});
		});
	});
