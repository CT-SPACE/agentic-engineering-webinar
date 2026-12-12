import rawDb from "../../backend/db.json";
import { DAYS } from "./config";
import type { Question } from "./types";

const db = rawDb as { questions: Question[] };

/**
 * The 24 questions from backend/db.json, keyed by day.
 * Days without an entry are dropped so the UI never renders an empty door.
 */
export const questionsByDay: ReadonlyMap<number, Question> = new Map(
	db.questions
		.filter((question) => question.day >= 1 && question.day <= DAYS)
		.map((question) => [question.day, question]),
);

if (questionsByDay.size !== DAYS) {
	console.warn(
		`Expected ${DAYS} questions in backend/db.json, found ${questionsByDay.size}.`,
	);
}

/** Days that actually have a question, ascending. */
export const days = [...questionsByDay.keys()].sort((a, b) => a - b);
