// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Production URL: used for canonical links and absolute URLs.
	site: 'https://eldojr.com',
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Geist',
			cssVariable: '--font-sans',
			fallbacks: ['system-ui', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/Geist-Variable.woff2'],
						weight: '100 900',
						style: 'normal',
					},
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: 'Geist Pixel Grid',
			cssVariable: '--font-pixel',
			fallbacks: ['ui-monospace', 'monospace'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/GeistPixel-Grid.woff2'],
						weight: 'normal',
						style: 'normal',
					},
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: 'Instrument Serif',
			cssVariable: '--font-serif',
			fallbacks: ['Georgia', 'serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/InstrumentSerif-Italic.woff2'],
						weight: 'normal',
						style: 'italic',
					},
				],
			},
		},
	],
});
