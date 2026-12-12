import type { Question } from "../types";

const COMBINING_MARKS = /\p{M}/gu;

/**
 * Normalizes a free-text answer: trims, lowercases, removes diacritics and
 * punctuation, and collapses whitespace. "Bleigießen" and "bleigießen " match.
 */
export function normalizeText(value: string): string {
	return value
		.normalize("NFD")
		.replace(COMBINING_MARKS, "")
		.replace(/ß/g, "ss")
		.toLowerCase()
		.replace(/[^\p{L}\p{N}\s]/gu, "")
		.replace(/\s+/g, " ")
		.trim();
}

export function isAnswerCorrect(question: Question, given: string | number): boolean {
	switch (question.type) {
		case "mc":
			return typeof given === "number" && given === question.correctIndex;
		case "text":
			return (
				typeof given === "string" &&
				question.answer !== undefined &&
				normalizeText(given) === normalizeText(question.answer)
			);
		default:
			// speedclick and code tasks report success through their own UI.
			return false;
	}
}
