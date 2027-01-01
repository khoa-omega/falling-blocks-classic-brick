export type GameTheme = 'classic' | 'brick' | 'modern';

export const THEME_OPTIONS: ReadonlyArray<{
	id: GameTheme;
	label: string;
	shortLabel: string;
	tagline: string;
}> = [
	{
		id: 'classic',
		label: 'Classic 1989',
		shortLabel: 'Classic',
		tagline: 'Crisp retro arcade palette with authentic 1989 console contrast.'
	},
	{
		id: 'brick',
		label: 'Brick LCD',
		shortLabel: 'Brick LCD',
		tagline: 'Nostalgic 9999-in-1 monochrome liquid-crystal pocket handheld.'
	},
	{
		id: 'modern',
		label: 'Modern',
		shortLabel: 'Modern',
		tagline: 'Vibrant neon polish, crisp glow effects, and high-DPI clarity.'
	}
];

class ThemeState {
	current = $state<GameTheme>('classic');

	constructor() {
		if (typeof document !== 'undefined') {
			const attr = document.documentElement.dataset.theme;
			if (attr === 'classic' || attr === 'brick' || attr === 'modern') {
				this.current = attr;
			}
		}
	}

	set(theme: GameTheme) {
		this.current = theme;
		if (typeof document !== 'undefined') {
			document.documentElement.dataset.theme = theme;
			const metaTheme = document.querySelector('meta[name="theme-color"]');
			if (metaTheme) {
				const colors: Record<GameTheme, string> = {
					classic: '#0b0e17',
					brick: '#c5d19b',
					modern: '#080714'
				};
				metaTheme.setAttribute('content', colors[theme]);
			}
		}
		try {
			localStorage.setItem('fb-theme', theme);
		} catch {
			// Ignore storage failures in private browsing
		}
	}
}

export const themeState = new ThemeState();
