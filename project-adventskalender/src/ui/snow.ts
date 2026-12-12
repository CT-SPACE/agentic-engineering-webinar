const FLAKE_COUNT = 18;

/** Decorative falling snow, paused automatically by prefers-reduced-motion. */
export function initSnow(container: HTMLElement): void {
	const layer = document.createElement("div");
	layer.className = "snow";
	layer.setAttribute("aria-hidden", "true");

	for (let i = 0; i < FLAKE_COUNT; i += 1) {
		const flake = document.createElement("span");
		flake.className = "snow__flake";
		flake.textContent = i % 3 === 0 ? "❅" : "❄";
		flake.style.left = `${(i * 37 + 11) % 100}%`;
		flake.style.animationDelay = `${(i * 0.73) % 9}s`;
		flake.style.animationDuration = `${9 + (i % 6) * 1.6}s`;
		flake.style.fontSize = `${10 + (i % 4) * 4}px`;
		layer.append(flake);
	}

	container.append(layer);
}
