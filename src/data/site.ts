export const site = {
	name: 'Eldo Jr.',
	title: 'Eldo Jr. | Portfolio',
	description: 'Personal portfolio of Eldo Jr.',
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
	meta: ['Full-Stack Developer', 'AI/ML Enthusiast', 'Vadodara, GJ'],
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
		title: 'Digital design',
		description: 'Interfaces where layout, hierarchy and motion work together, from first prototype to final polish.',
	},
	{
		icon: 'code',
		title: 'Full-stack development',
		description: 'Clean, fast code that ships the design exactly as intended, across every layer of the stack.',
	},
	{
		icon: 'ai',
		title: 'AI & ML integration',
		description: 'Intelligence built into the product, so features feel natural to use and not bolted on.',
	},
] as const;

export const marqueeWords = ['Interaction', 'Motion', 'Craft', 'Development', 'Intelligence'];

// From the About section of the previous portfolio.
export const about = {
	paragraphs: [
		"I'm Eldo, a full-stack developer from Inhambane, Mozambique, a province known as \u201cTerra de Boa Gente\u201d. I work where creativity meets technology, taking ideas from concept to code with close attention to detail.",
		"I'm studying Information Technology and Engineering at Parul University in India. Away from the screen you'll find me playing football, reading, at a chess board or at a hackathon.",
	],
	facts: [
		{ icon: 'school', title: 'Parul University', detail: 'B.Tech IT & Engineering, 2024\u20132028', href: 'https://paruluniversity.ac.in/' },
		{ icon: 'pin', title: 'Vadodara, GJ', detail: 'Based in India' },
		{ icon: 'github', title: 'GitHub', detail: 'Open source, @eldoJr', href: 'https://github.com/eldoJr' },
		{ icon: 'leetcode', title: 'LeetCode', detail: 'Problem solving, @elldojr', href: 'https://leetcode.com/u/elldojr/' },
	],
} as const;

export const footer = {
	heading: 'Looking for your next full-stack developer?',
	subheading: "I'd love to hear what you're building and explore how I could contribute",
	name: 'Eldo Macuácua',
	credit: 'Powered by caffeine, curiosity & way too many browser tabs',
	// Where I am now: studying at Parul University, Vadodara.
	location: 'Vadodara, India',
	timeZone: 'Asia/Kolkata',
};
