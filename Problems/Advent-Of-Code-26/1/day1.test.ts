import { describe, expect, it } from "vitest";
import input from "./input";
import { getThe3MostCommonIds, getThe3MostUncommonIds, giveResultAsOneNumber } from "./solver";

export const dayOne = () =>
	describe("Day 1", () => {
		describe("Part One", () => {
			it("should return the 3 most common id's of a list", () => {
				expect(getThe3MostCommonIds([1, 1, 1, 2, 2, 3, 3, 3, 3])).toEqual({ id1: 3, id2: 1, id3: 2 });
			});

			it("should return the 3 most common id's of a list", () => {
				expect(getThe3MostCommonIds([1, 2, 3])).toEqual({ id1: 1, id2: 2, id3: 3 });
			});

			it("should return the 3 most common id's of the tasks Input", () => {
				expect(getThe3MostCommonIds(input)).toEqual({ id1: 818, id2: 764, id3: 203 });
			});

			it("should return the correct product number for the input", () => {
				expect(giveResultAsOneNumber(getThe3MostCommonIds(input))).toEqual(126865256);
			});
		});

		describe("Part One - edge cases", () => {
			it("should work with an unsorted list", () => {
				expect(getThe3MostCommonIds([9, 7, 5, 7, 5, 9, 5, 7, 5, 4])).toEqual({ id1: 5, id2: 7, id3: 9 });
			});

			it("should handle zero and negative ids", () => {
				expect(getThe3MostCommonIds([0, 0, 0, -1, -1, 2])).toEqual({ id1: 0, id2: -1, id3: 2 });
			});

			it("should ignore ids beyond the top 3", () => {
				expect(getThe3MostCommonIds([1, 2, 3, 4, 4])).toEqual({ id1: 4, id2: 1, id3: 2 });
			});

			it("should keep first-occurrence order on ties", () => {
				expect(getThe3MostCommonIds([4, 4, 6, 6, 8, 8])).toEqual({ id1: 4, id2: 6, id3: 8 });
			});

			it("should not mutate the input list", () => {
				const list = [3, 1, 3, 2, 2, 3];
				const copy = [...list];
				getThe3MostCommonIds(list);
				expect(list).toEqual(copy);
			});

			it("should throw if fewer than 3 distinct ids exist", () => {
				expect(() => getThe3MostCommonIds([1, 1, 2])).toThrow();
			});
		});

		describe("Part Two - edge cases", () => {
			it("should work with an unsorted list", () => {
				expect(getThe3MostUncommonIds([9, 7, 5, 7, 5, 9, 5, 7, 5, 4])).toEqual({ id1: 4, id2: 9, id3: 7 });
			});

			it("should handle zero and negative ids", () => {
				expect(getThe3MostUncommonIds([0, 0, 0, -1, -1, 2])).toEqual({ id1: 2, id2: -1, id3: 0 });
			});

			it("should ignore ids beyond the bottom 3", () => {
				expect(getThe3MostUncommonIds([1, 1, 2, 2, 3, 3, 4, 5, 6])).toEqual({ id1: 6, id2: 5, id3: 4 });
			});

			it("should keep reversed first-occurrence order on ties", () => {
				expect(getThe3MostUncommonIds([4, 4, 6, 6, 8, 8])).toEqual({ id1: 8, id2: 6, id3: 4 });
			});

			it("should not mutate the input list", () => {
				const list = [3, 1, 3, 2, 2, 3];
				const copy = [...list];
				getThe3MostUncommonIds(list);
				expect(list).toEqual(copy);
			});

			it("should throw if fewer than 3 distinct ids exist", () => {
				expect(() => getThe3MostUncommonIds([1, 1, 2])).toThrow();
			});
		});

		describe("giveResultAsOneNumber", () => {
			it("should multiply the three ids", () => {
				expect(giveResultAsOneNumber({ id1: 2, id2: 3, id3: 4 })).toBe(24);
			});

			it("should return 0 if any id is 0", () => {
				expect(giveResultAsOneNumber({ id1: 0, id2: 3, id3: 4 })).toBe(0);
			});

			it("should handle negative ids", () => {
				expect(giveResultAsOneNumber({ id1: -2, id2: 3, id3: 4 })).toBe(-24);
			});
		});

		describe("Part Two", () => {
			it("should return the 3 most uncommon id's of a list", () => {
				expect(getThe3MostUncommonIds([1, 1, 1, 2, 2, 3, 3, 3, 3])).toEqual({ id1: 2, id2: 1, id3: 3 });
			});

			it("should return the 3 most uncommon id's of a list", () => {
				expect(getThe3MostUncommonIds([3, 2, 1])).toEqual({ id1: 1, id2: 2, id3: 3 });
			});

			it("should return the 3 most uncommon id's of the tasks Input", () => {
				expect(getThe3MostUncommonIds(input)).toEqual({ id1: 179, id2: 525, id3: 244 });
			});

			it("should return the correct product number for the input", () => {
				expect(giveResultAsOneNumber(getThe3MostUncommonIds(input))).toEqual(22929900);
			});
		});
	});
