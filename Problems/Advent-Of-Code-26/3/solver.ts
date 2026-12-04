function loop(input: string[], func: (currentCount: number, posIndex: number, rowIndex: number) => number): number {
	let count = 0;

	for (let rowIndex = 0; rowIndex < input.length - 1; rowIndex++) {
		const row = input[rowIndex].split("");

		for (let posIndex = 0; posIndex < row.length; posIndex++) {
			if (row[posIndex] === "#") {
				count = func(count, posIndex, rowIndex);
			}
		}
	}
	return count;
}

function countSquares(input: string[]): number {
	return loop(input, (count, posIndex, rowIndex) => {
		const row = input[rowIndex];
		let c = count;

		for (let rightPI = posIndex + 1; rightPI < row.length; rightPI++) {
			if (row[rightPI] === "#") {
				const length = rightPI - posIndex;
				const newRowI = rowIndex + length;

				if (newRowI < input.length && input[newRowI].at(rightPI) === "#" && input[newRowI].at(posIndex) === "#")
					c = c + 1;
			}
		}
		return c;
	});
}

// The distanz is still the same, even when rotated
function countAllSquares(input: string[]): number {
	return loop(input, (count, posIndex, rowIndex) => {
		let c = count;
		for (let downRI = rowIndex; downRI < input.length; downRI++) {
			const row = input[downRI];

			for (let rightPI = posIndex + 1; rightPI < row.length; rightPI++) {
				if (row[rightPI] === "#") {
					const rowDiff = downRI - rowIndex; // 4
					const posDiff = rightPI - posIndex; // 2
					const length = rowDiff + posDiff; // 6

					// Right-Down Pos
					const rNewRowI = downRI + posDiff;
					const rNewPosI = rightPI - rowDiff;

					if (rNewRowI >= input.length || rNewPosI >= row.length || rNewRowI < 0 || rNewPosI < 0) continue;

					// Left-Down Pos
					const lNewRowI = rowIndex + posDiff;
					const lNewPosI = rightPI - length;

					if (lNewRowI >= input.length || lNewPosI >= row.length || lNewRowI < 0 || lNewPosI < 0) continue;

					if (input[rNewRowI].at(rNewPosI)! === "#" && input[lNewRowI].at(lNewPosI)! === "#") {
						console.log(
							`TL: (${posIndex},${rowIndex}), TR: (${rightPI},${downRI}), DR: (${rNewPosI},${rNewRowI}), DL: (${lNewPosI}${lNewRowI})`
						);
						c = c + 1;
					}
				}
			}
		}
		return c;
	});
}

export { countAllSquares, countSquares };
