export type TaskType = "mc" | "text" | "speedclick" | "code";

export interface Question {
	day: number;
	type: TaskType;
	question: string;
	options?: string[];
	correctIndex?: number;
	answer?: string;
	reward: string;
}

export type DoorStatus = "locked" | "open" | "solved";

export interface Progress {
	version: 1;
	/** Days that have been solved (1–24). */
	solved: number[];
	/** Display order of the door numbers in the grid, fixed per playthrough. */
	order: number[];
}
