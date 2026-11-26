// PLACEHOLDERS. The previous portfolio has no testimonials, so these entries only show the layout.
// Replace every entry with a real quote (with the person's permission) before publishing.
// Set `photo` to an imported image to show a portrait; without it the initials are shown.
import type { ImageMetadata } from 'astro';

export interface Testimonial {
	quote: string;
	name: string;
	role: string;
	photo?: ImageMetadata;
}

export const testimonialsHeading = 'Your satisfaction is my priority. See what others have to say';

export const testimonials: Testimonial[] = [
	{
		quote:
			'Placeholder quote. Ask a client to describe the problem you solved together, how you worked and the result they saw. Two to four sentences read best here.',
		name: 'Client Name',
		role: 'Role @ Company',
	},
	{
		quote:
			'Placeholder quote. A teammate or classmate can speak to how you take ownership, communicate and follow through on your work.',
		name: 'Teammate Name',
		role: 'Role @ Company',
	},
	{
		quote:
			'Placeholder quote. A mentor, lecturer or hackathon organiser can describe how you learn, experiment and help the people around you.',
		name: 'Mentor Name',
		role: 'Role @ Organisation',
	},
	{
		quote:
			'Placeholder quote. Add as many entries as you like; the row scrolls sideways and keeps the same layout.',
		name: 'Another Name',
		role: 'Role @ Company',
	},
];
