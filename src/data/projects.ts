import type { ToolKey } from './tools';

export interface Project {
	/** URL segment for the single project page: /projects/<slug> */
	slug: string;
	title: string;
	description: string;
	role: string;
	/** Few, big words shown on the card, one per scroll step. Use \n for a line break. */
	headlines: string[];
	/** Optional proof point. Only use numbers that are true. */
	stat?: { value: string; label: string };
	tech: ToolKey[];
	links: { source: string; live: string };
}

// Content taken from the featured projects of the previous portfolio.
export const projects: Project[] = [
	{
		slug: 'project-era',
		title: 'Project ERA',
		headlines: ['Agents that\nnever clock out.', 'Local when private.\nCloud when heavy.', 'Run it from\nTelegram.'],
		stat: { value: '24/7', label: 'autonomous execution' },
		description:
			'Autonomous multi-agent platform powered by LLMs. Specialized agents handle contracts, invoices, HR and scheduling, controlled from a web dashboard or Telegram, with hybrid local and cloud model routing.',
		role: 'Full-Stack Developer',
		tech: ['react', 'typescript', 'tailwind', 'vite', 'framer', 'node', 'express', 'ollama'],
		links: { source: 'https://github.com/eldoJr', live: '' },
	},
	{
		slug: 'skole-os',
		title: 'Skole OS',
		headlines: ['School,\nrunning itself.', 'Parents informed,\nautomatically.', 'Attendance to\nperformance.'],
		stat: { value: '5', label: 'workflows in one platform' },
		description:
			'End-to-end school management powered by AI agents. Attendance, parent communication, academic pipelines and student performance in a single self-updating platform.',
		role: 'Full-Stack Developer',
		tech: ['nextjs', 'react', 'typescript', 'tailwind'],
		links: { source: 'https://github.com/eldoJr', live: '' },
	},
	{
		slug: 'nhonga-net',
		title: 'NhongaNet',
		headlines: ['Every opportunity,\none place.', 'Jobs. Freelance.\nNetworking. Study.', 'Built for\nMozambique.'],
		stat: { value: '4', label: 'opportunity types, one ecosystem' },
		description:
			"Mozambique's all-in-one professional platform. Job recruitment, freelance services, B2B networking and academic opportunities in one ecosystem built for the local market.",
		role: 'Full-Stack Developer',
		tech: ['vite', 'framer', 'node', 'express', 'postgres', 'prisma'],
		links: { source: 'https://github.com/eldoJr', live: 'https://nhonga-net.vercel.app/' },
	},
	{
		slug: 'jd-store',
		title: 'JD Store',
		headlines: ['Shop. Pay.\nTrack.', 'Razorpay payments,\nbuilt in.', 'One storefront.\nOne admin.'],
		stat: { value: '2', label: 'apps: storefront and admin' },
		description:
			'Full-stack e-commerce platform with a product catalog, Razorpay payments, JWT auth, order tracking and a separate admin dashboard.',
		role: 'Full-Stack Developer',
		tech: ['tailwind', 'node', 'express', 'mongodb', 'ses', 'razorpay'],
		links: { source: 'https://github.com/eldoJr', live: 'https://jdstore.in/' },
	},
	{
		slug: 'mind-and-wholeness',
		title: 'Mind & Wholeness',
		headlines: ['Find stillness,\ndaily.', 'Contemplative wisdom,\neveryday practice.', 'Healing within.\nHealing around.'],
		description:
			'A website supporting people seeking healing within themselves and the world around them, through everyday Christian contemplative wisdom and practices.',
		role: 'Frontend Developer',
		tech: ['react', 'typescript', 'tailwind', 'lucide', 'vercel'],
		links: { source: 'https://github.com/eldoJr', live: 'https://mind-and-wholeness.vercel.app/' },
	},
];
