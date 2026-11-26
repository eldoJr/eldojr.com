import { animate } from 'motion';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const spring = { type: 'spring', stiffness: 220, damping: 14, mass: 0.6 } as const;

// Any [data-magnet] wrapper pulls its first <button> toward the pointer.
document.querySelectorAll<HTMLElement>('[data-magnet]').forEach((area) => {
	const button = area.querySelector<HTMLElement>('button');
	if (!button) return;

	area.addEventListener('pointermove', (event) => {
		if (reduced.matches || event.pointerType !== 'mouse') return;
		const rect = area.getBoundingClientRect();
		const x = event.clientX - (rect.left + rect.width / 2);
		const y = event.clientY - (rect.top + rect.height / 2);
		animate(button, { x: x * 0.35, y: y * 0.35 }, spring);
	});

	area.addEventListener('pointerleave', () => {
		animate(button, { x: 0, y: 0 }, spring);
	});
});
