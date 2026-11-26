// Mouse parallax: elements with data-depth (max shift in px) drift against the pointer.
// Higher depth = closer layer = larger shift. Uses the individual `translate` property so it
// never conflicts with transform-based animations on the same element.
const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

if (fine.matches && !reduced.matches) {
	const layers = [...document.querySelectorAll<HTMLElement>('[data-depth]')].map((el) => ({
		el,
		depth: Number(el.dataset.depth) || 0,
	}));

	let targetX = 0;
	let targetY = 0;
	let currentX = 0;
	let currentY = 0;
	let frame = 0;

	const render = () => {
		currentX += (targetX - currentX) * 0.08;
		currentY += (targetY - currentY) * 0.08;
		for (const { el, depth } of layers) {
			el.style.translate = `${(-currentX * depth).toFixed(2)}px ${(-currentY * depth).toFixed(2)}px`;
		}
		const settled = Math.abs(targetX - currentX) < 0.001 && Math.abs(targetY - currentY) < 0.001;
		frame = settled ? 0 : requestAnimationFrame(render);
	};
	const start = () => {
		if (!frame) frame = requestAnimationFrame(render);
	};

	if (layers.length) {
		window.addEventListener('pointermove', (event) => {
			if (event.pointerType !== 'mouse') return;
			// Normalise to -1..1 from the viewport centre.
			targetX = (event.clientX / innerWidth - 0.5) * 2;
			targetY = (event.clientY / innerHeight - 0.5) * 2;
			start();
		});
		document.addEventListener('pointerleave', () => {
			targetX = 0;
			targetY = 0;
			start();
		});
	}
}
