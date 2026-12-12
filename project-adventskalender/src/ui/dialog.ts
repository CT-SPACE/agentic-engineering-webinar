import { isAnswerCorrect } from "../logic/answers";
import type { Question } from "../types";

export interface DoorDialogOptions {
	question: Question;
	solved: boolean;
	onSolved: () => void;
	onClosed?: () => void;
}

const STAR_TO_REWARD_DELAY_MS = 1600;

export function openDoorDialog({
	question,
	solved,
	onSolved,
	onClosed,
}: DoorDialogOptions): void {
	const previouslyFocused = document.activeElement as HTMLElement | null;
	let closeTimer: number | undefined;

	const overlay = document.createElement("div");
	overlay.className = "overlay";

	const dialog = document.createElement("div");
	dialog.className = "dialog";
	dialog.setAttribute("role", "dialog");
	dialog.setAttribute("aria-modal", "true");
	dialog.setAttribute("aria-labelledby", "dialog-title");
	overlay.append(dialog);
	document.body.append(overlay);

	const feedback = document.createElement("p");
	feedback.className = "dialog__feedback";
	feedback.setAttribute("role", "status");
	feedback.setAttribute("aria-live", "polite");

	function close(): void {
		window.clearTimeout(closeTimer);
		overlay.classList.add("overlay--closing");
		document.removeEventListener("keydown", onKeydown);
		window.setTimeout(() => {
			overlay.remove();
			document.body.classList.remove("has-dialog");
			if (previouslyFocused?.isConnected) previouslyFocused.focus();
			onClosed?.();
		}, 150);
	}

	function onKeydown(event: KeyboardEvent): void {
		if (event.key === "Escape") close();
	}

	overlay.addEventListener("click", (event) => {
		if (event.target === overlay) close();
	});
	document.addEventListener("keydown", onKeydown);
	document.body.classList.add("has-dialog");

	function renderShell(title: string): HTMLElement {
		dialog.replaceChildren();
		feedback.textContent = "";

		const top = document.createElement("div");
		top.className = "dialog__top";

		const day = document.createElement("span");
		day.className = "dialog__day";
		day.textContent = `Türchen ${question.day}`;

		const closeButton = document.createElement("button");
		closeButton.type = "button";
		closeButton.className = "dialog__close";
		closeButton.setAttribute("aria-label", "Dialog schließen");
		closeButton.textContent = "×";
		closeButton.addEventListener("click", close);

		top.append(day, closeButton);

		const heading = document.createElement("h2");
		heading.id = "dialog-title";
		heading.className = "dialog__title";
		heading.textContent = title;

		const body = document.createElement("div");
		body.className = "dialog__body";

		dialog.append(top, heading, body);
		return body;
	}

	function renderQuestion(): void {
		const body = renderShell(question.question);

		const options = document.createElement("div");
		options.className = "options";
		options.setAttribute("role", "group");
		options.setAttribute("aria-label", "Antwortmöglichkeiten");

		const buttons: HTMLButtonElement[] = (question.options ?? []).map((option, index) => {
			const button = document.createElement("button");
			button.type = "button";
			button.className = "option";
			button.textContent = option;
			button.addEventListener("click", () => handleAnswer(index, button, buttons));
			options.append(button);
			return button;
		});

		body.append(options, feedback);
		buttons[0]?.focus();
	}

	function handleAnswer(index: number, chosen: HTMLButtonElement, buttons: HTMLButtonElement[]): void {
		if (!isAnswerCorrect(question, index)) {
			chosen.classList.add("option--wrong");
			chosen.setAttribute("aria-invalid", "true");
			feedback.textContent = "Das war leider nicht richtig – versuch es noch einmal.";
			dialog.classList.remove("dialog--shake");
			void dialog.offsetWidth; // restart the shake animation
			dialog.classList.add("dialog--shake");
			window.setTimeout(() => {
				chosen.classList.remove("option--wrong");
				chosen.removeAttribute("aria-invalid");
			}, 600);
			return;
		}

		for (const button of buttons) button.disabled = true;
		chosen.classList.add("option--correct");
		onSolved();
		feedback.textContent = "Richtig!";
		renderStar();
	}

	function renderStar(): void {
		const body = renderShell("Geschafft!");
		body.replaceChildren();

		const star = document.createElement("button");
		star.type = "button";
		star.className = "snow-star";
		star.setAttribute("aria-label", "Schneestern – Aufgabe noch einmal ansehen");
		star.textContent = "✶";

		const reward = document.createElement("p");
		reward.className = "reward";
		reward.textContent = question.reward;

		body.append(star, reward, feedback);

		if (!solved) {
			feedback.textContent = "Richtig!";
			star.addEventListener("click", () => {
				window.clearTimeout(closeTimer);
				renderSolution();
			});
			closeTimer = window.setTimeout(close, STAR_TO_REWARD_DELAY_MS);
			return;
		}

		star.addEventListener("click", () => renderSolution());
	}

	function renderSolution(): void {
		const body = renderShell(question.question);
		body.replaceChildren();

		const answer = document.createElement("p");
		answer.className = "solution";
		const correct = question.options?.[question.correctIndex ?? -1];
		answer.textContent = correct ? `Richtige Antwort: ${correct}` : "Diese Aufgabe wurde gelöst.";

		const back = document.createElement("button");
		back.type = "button";
		back.className = "button button--ghost";
		back.textContent = "★ Zurück zum Schneestern";
		back.addEventListener("click", () => renderStar());

		body.append(answer, back, feedback);
		back.focus();
	}

	if (solved) {
		renderStar();
	} else {
		renderQuestion();
	}
}
