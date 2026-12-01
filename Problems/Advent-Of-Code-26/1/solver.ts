/* Utils */
// Returns a sorted map with each element from the input list as a key and the count of this key as the value
function getFrequencyMapSortedDesc(list: number[]): Map<number, number> {
	const map = new Map(Array.from(new Set(list).values()).map((val) => [val, 0]));

	list.forEach((e) => {
		map.set(e, map.get(e)! + 1);
	});

	return new Map([...map.entries()].sort((a, b) => b[1] - a[1]));
}

function giveResultAsOneNumber(result: { id1: number; id2: number; id3: number }): number {
	return result.id1 * result.id2 * result.id3;
}

const toFewElements = new Error("The id-list needs contain at least 3 elements!");

/* Part One */
function getThe3MostCommonIds(ids: number[]): { id1: number; id2: number; id3: number } {
	if (ids.length < 3) throw toFewElements;

	const sortedMapArray = Array.from(getFrequencyMapSortedDesc(ids).entries());

	return { id1: sortedMapArray[0][0], id2: sortedMapArray[1][0], id3: sortedMapArray[2][0] };
}

/* Part Two*/
function getThe3MostUncommonIds(ids: number[]): { id1: number; id2: number; id3: number } {
	if (ids.length < 3) throw toFewElements;

	const sortedMapArray = Array.from(getFrequencyMapSortedDesc(ids).entries());

	return { id1: sortedMapArray.at(-1)![0], id2: sortedMapArray.at(-2)![0], id3: sortedMapArray.at(-3)![0] };
}

export { getThe3MostCommonIds, getThe3MostUncommonIds, giveResultAsOneNumber };
