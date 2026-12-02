const map = "roygbvroygbv";
const start = "r";

function moveRobot(program: string): number {
	let steps = 0;
	let currentColor: string = start;

	program.split("").forEach((element) => {
		const currentPos = map.indexOf(currentColor);
		const nextPos = map.indexOf(element, currentPos + 1);

		steps = steps + (nextPos - currentPos);
		currentColor = element;
	});

	return steps;
}

function rearrangeProgramm(program: string): string {
	const getNextLetter = (letter: string) => {
		let nextLetterIndex = -1;

		for (let i = 6; i > 0; i--) {
			nextLetterIndex = currentProgram.findIndex((val) => val === map.at(map.indexOf(letter) + i));
			if (nextLetterIndex >= 0) break;
		}

		if (nextLetterIndex >= 0) {
			if (nextLetterIndex === 0) return currentProgram.shift();
			return currentProgram.splice(nextLetterIndex, 1);
		}
	};

	let newProgram = start;

	const currentProgram = program.split("");

	while (currentProgram.length > 0) {
		const current = newProgram.at(-1);
		const nextLetter = getNextLetter(current!);

		if (nextLetter === undefined) break;

		newProgram = `${newProgram}${nextLetter}`;
	}

	return newProgram.substring(1);
}

export { moveRobot, rearrangeProgramm };
