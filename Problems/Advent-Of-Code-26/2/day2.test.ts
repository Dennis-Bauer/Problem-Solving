import { describe, expect, it } from "vitest";
import input from "./input";
import { moveRobot } from "./solver";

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
	});
