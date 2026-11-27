import {
	siAntdesign,
	siCloudinary,
	siJsonwebtokens,
	siMongoose,
	siReacthookform,
	siReactrouter,
	siRedux,
	siShadcnui,
	siTelegram,
	siZod,
	siExpress,
	siFramer,
	siLucide,
	siMongodb,
	siNextdotjs,
	siNodedotjs,
	siOllama,
	siPostgresql,
	siPrisma,
	siRazorpay,
	siReact,
	siTailwindcss,
	siTypescript,
	siVercel,
	siVite,
} from 'simple-icons';

export interface Tool {
	name: string;
	/** SVG path data on a 24x24 grid. */
	path: string;
}

// Brand icons come from simple-icons. AWS brand icons are not in that set, so SES uses a generic mail icon.
const brand = (icon: { title: string; path: string }, name = icon.title): Tool => ({ name, path: icon.path });

export const tools = {
	react: brand(siReact),
	typescript: brand(siTypescript),
	tailwind: brand(siTailwindcss, 'Tailwind CSS'),
	vite: brand(siVite),
	framer: brand(siFramer, 'Framer Motion'),
	node: brand(siNodedotjs, 'Node.js'),
	express: brand(siExpress),
	ollama: brand(siOllama),
	nextjs: brand(siNextdotjs, 'Next.js'),
	mongodb: brand(siMongodb, 'MongoDB'),
	postgres: brand(siPostgresql, 'PostgreSQL'),
	prisma: brand(siPrisma),
	razorpay: brand(siRazorpay),
	lucide: brand(siLucide, 'Lucide'),
	vercel: brand(siVercel),
	shadcn: brand(siShadcnui),
	telegram: brand(siTelegram),
	reactrouter: brand(siReactrouter),
	reacthookform: brand(siReacthookform),
	zod: brand(siZod),
	redux: brand(siRedux, 'Redux Toolkit'),
	cloudinary: brand(siCloudinary),
	antd: brand(siAntdesign),
	jwt: brand(siJsonwebtokens, 'JWT'),
	mongoose: brand(siMongoose),
	ses: {
		name: 'AWS SES',
		path: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.6 2L12 12.4 19.4 7H4.6ZM4 8.9V17h16V8.9l-8 5.8-8-5.8Z',
	},
} satisfies Record<string, Tool>;

export type ToolKey = keyof typeof tools;
