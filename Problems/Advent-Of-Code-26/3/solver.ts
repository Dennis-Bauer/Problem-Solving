function countSquares(input: string[]): number {
	let count = 0;

	for (let rowIndex = 0; rowIndex < input.length - 1; rowIndex++) {
		const row = input[rowIndex].split("");

		for (let posIndex = 0; posIndex < row.length; posIndex++) {
			if (row[posIndex] === "#") {
				for (let rightPI = posIndex + 1; rightPI < row.length; rightPI++) {
					if (row[rightPI] === "#") {
						const length = rightPI - posIndex;
						const newRowI = rowIndex + length;

						if (newRowI < input.length && input[newRowI].at(rightPI) === "#" && input[newRowI].at(posIndex) === "#")
							count++;
					}
				}
			}
		}
	}
	return count;
}

export { countSquares };
