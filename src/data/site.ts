export const site = {
	name: 'Eldo Jr.',
	title: 'Eldo Jr. | Portfolio',
	description: 'Personal portfolio of Eldo Jr.',
	url: 'https://eldojr.com',
};

export const navigation = [
	{ label: 'About', href: '/about' },
	{ label: 'Services', href: '/services' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Contact', href: '/contact' },
];

export const hero = {
	tagline:
		'I design and develop digital experiences with a focus on craft, motion, and interaction, creating interfaces where every detail is intentional, and intelligence is built in.',
	meta: ['Full-Stack Developer', 'AI/ML Enthusiast', 'Mozambique'],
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
