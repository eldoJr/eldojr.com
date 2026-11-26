// Lets a mouse drag a horizontal scroll container, with a short throw on release.
// Touch and trackpads already scroll natively, so only the mouse is handled.
// While dragging, the track gets [data-dragging] (style it to turn off snapping and selection),
// and a click that ends a drag is swallowed so links inside are not opened by accident.
export function dragScroll(track: HTMLElement) {
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	let dragging = false;
	let moved = false;
	let startX = 0;
	let startScroll = 0;
	let lastX = 0;
	let velocity = 0;

	track.addEventListener('pointerdown', (event) => {
		if (event.pointerType !== 'mouse' || event.button !== 0) return;
		dragging = true;
		moved = false;
		startX = lastX = event.clientX;
		startScroll = track.scrollLeft;
		velocity = 0;
	});

	window.addEventListener('pointermove', (event) => {
		if (!dragging) return;
		const dx = event.clientX - startX;
		if (!moved && Math.abs(dx) > 6) {
			moved = true;
			track.setAttribute('data-dragging', '');
		}
		if (!moved) return;
		velocity = event.clientX - lastX;
		lastX = event.clientX;
		track.scrollLeft = startScroll - dx;
	});

	window.addEventListener('pointerup', () => {
		if (!dragging) return;
		dragging = false;
		if (!moved) return;
		const max = track.scrollWidth - track.clientWidth;
		const throwTo = track.scrollLeft - velocity * (reduced ? 0 : 12);
		track.removeAttribute('data-dragging');
		track.scrollTo({ left: Math.max(0, Math.min(max, throwTo)) });
	});

	track.addEventListener(
		'click',
		(event) => {
			if (!moved) return;
			event.preventDefault();
			event.stopPropagation();
			moved = false;
		},
		true,
	);
}
