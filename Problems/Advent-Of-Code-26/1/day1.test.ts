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
