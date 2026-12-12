import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

interface Question {
	day: number;
	options: string[];
	correctIndex: number;
}

const dbPath = fileURLToPath(new URL("../../backend/db.json", import.meta.url));

export const questions: Question[] = (
	JSON.parse(readFileSync(dbPath, "utf8")) as { questions: Question[] }
).questions;

export function questionFor(day: number): Question {
	const question = questions.find((entry) => entry.day === day);
	if (!question) throw new Error(`No question for day ${day}`);
	return question;
}
