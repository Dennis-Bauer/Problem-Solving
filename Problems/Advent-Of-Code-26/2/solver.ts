function moveRobot(program: string): number {
	const map = "roygbvroygbv";

	let steps = 0;
	let currentColor: string = "r";

	program.split("").forEach((element) => {
		const currentPos = map.indexOf(currentColor);
		const nextPos = map.indexOf(element, currentPos + 1);
		console.log(nextPos - currentPos);

		steps = steps + (nextPos - currentPos);
		currentColor = element;
	});

	return steps;
}

export { moveRobot };
