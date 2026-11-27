export const site = {
	name: 'Eldo Jr.',
	title: 'Eldo Jr. | Portfolio',
	description: 'Eldo Macuácua is a UI/UX designer and iOS, Android, web and app developer who designs and builds digital products end to end.',
	url: 'https://eldojr.com',
};

export const resumeUrl = 'https://drive.google.com/file/d/1a8KZS2_ce86hEaxNKv514pJpKOz-0l8D/view';

// Section links point at the home page, so they also work from project pages.
export const navigation = [
	{ label: 'About Me', href: '/#about' },
	{ label: 'Projects', href: '/#works' },
	{ label: 'Contact', href: '/#contact' },
	{ label: 'Resume', href: resumeUrl, external: true },
];

export const hero = {
	tagline:
		'I design and develop digital experiences with a focus on craft, motion, and interaction, creating interfaces where every detail is intentional, and intelligence is built in.',
	meta: ['UI/UX Designer', 'iOS • Android • Web & App Developer', 'Vadodara, GJ'],
};

export const socials = {
	linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eldomacuacua/' },
	github: { label: 'GitHub', href: 'https://github.com/eldoJr' },
	email: 'eldomacuacua@gmail.com',
};

// Condensed from the "What I do" section of the previous portfolio.
export const services = [
	{
		icon: 'design',
		title: 'UI/UX design',
		description: 'Research, flows and interfaces where layout, hierarchy and motion work together, from first wireframe to final polish.',
	},
	{
		icon: 'devices',
		title: 'Web & app development',
		description: 'iOS, Android and web apps built full stack, shipping the design exactly as intended on every screen.',
	},
	{
		icon: 'ai',
		title: 'AI & ML integration',
		description: 'Intelligence built into the product, so features feel natural to use and not bolted on.',
	},
] as const;

export const marqueeWords = ['UI/UX Design', 'iOS', 'Android', 'Web', 'Motion', 'Intelligence'];

// From the About section of the previous portfolio.
export const about = {
	// Each paragraph is a list of pieces: plain text, or { text, href } for a link.
	paragraphs: [
		[
			"I'm Eldo Ant\u00f3nio Macu\u00e1cua, hailing from Inhambane, a province in Mozambique fondly referred to as the \u201cTerra de Boa Gente\u201d.",
		],
		['I work at the intersection of creativity and technology. From concept to code, I bring ideas to life with meticulous attention to detail.'],
		[
			"I am currently undertaking my Bachelor's degree in Information Technology and Engineering (2024\u20132028) at ",
			{ text: 'Parul University', href: 'https://paruluniversity.ac.in/' },
			', India.',
		],
		["Away from the screen you'll find me playing football, reading, at a chess board or at a hackathon."],
	],
	facts: [
		{ icon: 'school', title: 'Parul University', detail: 'B.Tech IT & Engineering, 2024\u20132028', href: 'https://paruluniversity.ac.in/' },
		{ icon: 'pin', title: 'Vadodara, GJ', detail: 'Based in India' },
		{ icon: 'github', title: 'GitHub', detail: 'Open source, @eldoJr', href: 'https://github.com/eldoJr' },
		{ icon: 'leetcode', title: 'LeetCode', detail: 'Problem solving, @elldojr', href: 'https://leetcode.com/u/elldojr/' },
	],
} as const;

export const footer = {
	heading: 'Looking for your next designer and developer?',
	subheading: "I'd love to hear what you're building and explore how I could contribute",
	name: 'Eldo Macuácua',
	credit: 'Powered by caffeine, curiosity & way too many browser tabs',
	// Where I am now: studying at Parul University, Vadodara.
	location: 'Vadodara, India',
	timeZone: 'Asia/Kolkata',
};
