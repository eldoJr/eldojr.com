// Smaller builds from the "Other projects" list of the previous portfolio.
// Each card is a typographic poster, so no screenshots are needed.
export interface SideProject {
	title: string;
	tagline: string;
	tech: string;
	href: string;
	/** Poster colours. */
	bg: string;
	fg: string;
	/** Poster type: bold sans or the pixel display face. */
	type: 'sans' | 'pixel';
}

export const sideProjectsIntro =
	'Small builds where I test ideas quickly, from game logic and real-time interfaces to motion and theming, before they find their way into bigger products.';

export const sideProjects: SideProject[] = [
	{
		title: 'Hangman',
		tagline: 'Guess the word. Save the man.',
		tech: 'React, Tailwind, Vite',
		href: 'https://hangman-game-react-js.vercel.app/',
		bg: '#c0392f',
		fg: '#ffffff',
		type: 'sans',
	},
	{
		title: 'Memory',
		tagline: 'Flip, match, remember.',
		tech: 'HTML, CSS, JavaScript',
		href: 'https://memory-game-js-omega-self.vercel.app/',
		bg: '#efe6cf',
		fg: '#161616',
		type: 'pixel',
	},
	{
		title: 'Hack Login',
		tagline: 'A login screen with attitude.',
		tech: 'HTML, CSS, JavaScript',
		href: 'https://hack-login-css.vercel.app/',
		bg: '#0d0f0d',
		fg: '#39ff88',
		type: 'pixel',
	},
	{
		title: 'Rock Paper Scissors',
		tagline: 'Best of you versus the machine.',
		tech: 'HTML, CSS, JavaScript',
		href: 'https://rock-paper-scissors-game-nine-pearl.vercel.app/',
		bg: '#2f4bd8',
		fg: '#ffffff',
		type: 'sans',
	},
	{
		title: 'Calculator',
		tagline: 'Same maths, light or dark.',
		tech: 'HTML, CSS, JavaScript',
		href: 'https://dark-light-calculator-omega.vercel.app/',
		bg: '#e9e9e9',
		fg: '#111111',
		type: 'sans',
	},
	{
		title: 'Alarm Clock',
		tagline: 'Real time, on time.',
		tech: 'HTML, CSS, JavaScript',
		href: 'https://digital-alarm-js.vercel.app/',
		bg: '#f2b632',
		fg: '#161616',
		type: 'pixel',
	},
	{
		title: 'To-Do',
		tagline: 'Add it. Do it. Done.',
		tech: 'React',
		href: 'https://to-do-app-gamma-lac.vercel.app/',
		bg: '#1f6b4f',
		fg: '#ffffff',
		type: 'sans',
	},
	{
		title: 'Custom Shell',
		tagline: 'A command line, written in C.',
		tech: 'C, GCC',
		href: 'https://github.com/eldoJr/custom_shell-C',
		bg: '#17181b',
		fg: '#ffffff',
		type: 'pixel',
	},
];
