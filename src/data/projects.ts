import type { ImageMetadata } from 'astro';
import projectEra from '../assets/projects/project-era.png';
import skoleOs from '../assets/projects/skole-os.png';
import nhongaNet from '../assets/projects/nhonga-net.png';
import jdStore from '../assets/projects/jd-store.png';
import mindAndWholeness from '../assets/projects/mind-and-wholeness.png';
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
	/** Screenshot shown on the project page (from the previous portfolio). */
	cover: { src: ImageMetadata; alt: string };
	/** Project page intro. */
	page: {
		/** Small line above the title. */
		eyebrow: string;
		/** Big pixel title. Use \n for a line break. */
		heading: string;
		/** One or two sentences on what the project is. */
		lead: string;
		/** Detail fields shown under the intro. Only facts. */
		approach: string;
		platform: string;
		status: string;
	};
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
		tech: ['react', 'typescript', 'tailwind', 'vite', 'framer', 'shadcn', 'ollama', 'telegram'],
		links: { source: 'https://github.com/eldoJr', live: '' },
		cover: { src: projectEra, alt: 'Project ERA dashboard' },
		page: {
			eyebrow: 'AI orchestration platform',
			heading: 'Agents That\nNever Clock Out.',
			lead: 'Building an autonomous team of AI agents that runs the repetitive side of a business, from contracts and invoices to HR and scheduling.',
			approach: 'Multi-agent orchestration with hybrid local and cloud LLM routing',
			platform: 'Web dashboard and Telegram',
			status: 'In development',
		},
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
		cover: { src: skoleOs, alt: 'Skole OS school management interface' },
		page: {
			eyebrow: 'AI-powered school management',
			heading: 'A School That\nRuns Itself.',
			lead: 'Bringing attendance, parent communication, academic pipelines and student performance into one platform that keeps itself up to date.',
			approach: 'AI agents automating administrative and academic workflows',
			platform: 'Web',
			status: 'In development',
		},
	},
	{
		slug: 'nhonga-net',
		title: 'NhongaNet',
		headlines: ['Every opportunity,\none place.', 'Jobs. Freelance.\nNetworking. Study.', 'Built for\nMozambique.'],
		stat: { value: '4', label: 'opportunity types, one ecosystem' },
		description:
			"Mozambique's all-in-one professional platform. Job recruitment, freelance services, B2B networking and academic opportunities in one ecosystem built for the local market.",
		role: 'Frontend Developer',
		tech: ['react', 'typescript', 'tailwind', 'vite', 'framer', 'reactrouter', 'reacthookform', 'zod', 'node', 'express', 'prisma', 'postgres'],
		links: { source: 'https://github.com/eldoJr', live: 'https://nhonga-net.vercel.app/' },
		cover: { src: nhongaNet, alt: 'NhongaNet professional platform homepage' },
		page: {
			eyebrow: 'Professional platform for Mozambique',
			heading: 'Every Opportunity,\nOne Place.',
			lead: "Connecting Mozambique's professionals with jobs, freelance work, business partners and academic opportunities in a single ecosystem.",
			approach: 'One platform for recruitment, freelancing, B2B networking and academia',
			platform: 'Web',
			status: 'Live',
		},
	},
	{
		slug: 'jd-store',
		title: 'JD Store',
		headlines: ['Shop. Pay.\nTrack.', 'Razorpay payments,\nbuilt in.', 'One storefront.\nOne admin.'],
		stat: { value: '2', label: 'apps: storefront and admin' },
		description:
			'Full-stack e-commerce platform with a product catalog, Razorpay payments, JWT auth, order tracking and a separate admin dashboard.',
		role: 'Full-Stack Developer',
		tech: ['react', 'redux', 'tailwind', 'framer', 'antd', 'node', 'express', 'mongodb', 'mongoose', 'jwt', 'razorpay', 'cloudinary', 'ses'],
		links: { source: 'https://github.com/eldoJr', live: 'https://jdstore.in/' },
		cover: { src: jdStore, alt: 'JD Store e-commerce storefront' },
		page: {
			eyebrow: 'E-commerce platform',
			heading: 'Shop, Pay\nand Track.',
			lead: 'A complete online store, from browsing the catalog to paying and tracking the order, with its own dashboard for the team behind it.',
			approach: 'Full-stack build with Razorpay payments, JWT auth and order tracking',
			platform: 'Web storefront and admin dashboard',
			status: 'Live',
		},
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
		cover: { src: mindAndWholeness, alt: 'Mind & Wholeness website homepage' },
		page: {
			eyebrow: 'Contemplative practice website',
			heading: 'Finding\nStillness, Daily.',
			lead: 'A calm place online for people seeking healing within themselves and in the world around them, through everyday contemplative practice.',
			approach: 'Content-first frontend focused on a quiet, readable experience',
			platform: 'Web',
			status: 'Live',
		},
	},
];
