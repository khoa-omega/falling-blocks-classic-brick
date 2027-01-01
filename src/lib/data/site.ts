import type { GameTheme } from '$lib/state/theme.svelte';

export const PLAY_STORE_URL =
	'https://play.google.com/store/apps/details?id=khoa.omega.tetris';

export const SUPPORT_EMAIL = 'nvkhoa05@gmail.com';

export interface GameModeItem {
	id: string;
	name: string;
	badge: string;
	summary: string;
	highlights: string[];
	screenshot: string;
	screenshotAlt: string;
}

export const GAME_MODES: GameModeItem[] = [
	{
		id: 'marathon',
		name: 'Marathon',
		badge: 'Classic Endless',
		summary:
			'Keep the board clean as pieces drop faster with every level. One rushed mistake can end a great run, which is what keeps you coming back.',
		highlights: [
			'Classic arcade gravity that ramps up as you clear lines',
			'Post your best runs to Google Play Games leaderboards',
			'Also works completely offline with local high scores'
		],
		screenshot: 'images/phone/classic-gameplay.jpg',
		screenshotAlt: 'Marathon gameplay in Classic 1989 style'
	},
	{
		id: 'challenge25',
		name: '25-Line Challenge',
		badge: 'Quick Run',
		summary:
			'Clear 25 lines and wrap up the match. A round takes a couple of minutes, so it fits nicely on a commute or a short break.',
		highlights: [
			'Fast rounds built for short sessions',
			'Push for a higher score before the final line clears',
			'One tap to jump right into the next round'
		],
		screenshot: 'images/phone/classic-challenge25.jpg',
		screenshotAlt: '25-Line Challenge gameplay on phone'
	},
	{
		id: 'nova',
		name: 'Modern & NOVA',
		badge: 'Fast Arcade',
		summary:
			'A faster modern ruleset with Hold, Hard Drop, and a Ghost preview. Charge the NOVA meter to freeze gravity and stack huge multi-line bursts.',
		highlights: [
			'Includes Marathon, Sprint 40L, Ultra, and Master speeds',
			'Trigger NOVA bursts to freeze time and chain big clears',
			'Rewarding combos, T-spins, and rank grades from E to SS'
		],
		screenshot: 'images/phone/modern-portrait.jpg',
		screenshotAlt: 'Modern and NOVA burst gameplay on phone'
	},
	{
		id: 'brick',
		name: 'Brick Classic',
		badge: 'Dot-Matrix LCD',
		summary:
			'A tribute to the classic pocket brick handhelds from the 90s. Pick from 10 shell colors, including the signature Classic Yellow.',
		highlights: [
			'Crisp monochrome dot-matrix display in portrait or landscape',
			'10 shell color palettes, including Classic Yellow and Matte Charcoal',
			'Tactile handheld layout with punchy retro sound effects'
		],
		screenshot: 'images/phone/brick-portrait.jpg',
		screenshotAlt: 'Brick Classic handheld gameplay in Classic Yellow shell'
	}
];

export interface DeviceShowcaseItem {
	id: 'phone' | 'foldable' | 'tablet' | 'pc';
	label: string;
	headline: string;
	description: string;
	images: Record<GameTheme, { src: string; alt: string; aspect: 'portrait' | 'landscape' | 'square' }>;
}

export const DEVICE_SHOWCASE: DeviceShowcaseItem[] = [
	{
		id: 'phone',
		label: 'Phone',
		headline: 'Built for One Hand or Two',
		description:
			'Play upright with one thumb or turn your phone sideways for a wider handheld shell. You can resize the buttons in Settings if you like bigger targets.',
		images: {
			classic: {
				src: 'images/phone/classic-gameplay.jpg',
				alt: 'Classic 1989 gameplay on Android phone',
				aspect: 'portrait'
			},
			brick: {
				src: 'images/phone/brick-portrait.jpg',
				alt: 'Brick Classic Yellow handheld on Android phone',
				aspect: 'portrait'
			},
			modern: {
				src: 'images/phone/modern-portrait.jpg',
				alt: 'Modern and NOVA theme on Android phone',
				aspect: 'portrait'
			}
		}
	},
	{
		id: 'foldable',
		label: 'Foldable',
		headline: 'Works Folded or Open',
		description:
			'Unfold your screen and the board scales up cleanly without stretched graphics or awkward button placement.',
		images: {
			classic: {
				src: 'images/foldable/unfolded-square.jpg',
				alt: 'Falling Blocks unfolded on a foldable display',
				aspect: 'square'
			},
			brick: {
				src: 'images/foldable/unfolded-4x3.jpg',
				alt: 'Falling Blocks on a wide foldable display',
				aspect: 'landscape'
			},
			modern: {
				src: 'images/foldable/unfolded-square.jpg',
				alt: 'Falling Blocks modern theme on foldable screen',
				aspect: 'square'
			}
		}
	},
	{
		id: 'tablet',
		label: 'Tablet',
		headline: 'Big Screen, Crisp Blocks',
		description:
			'Looks sharp on 7-inch and 10-inch tablets. Pair a Bluetooth controller and prop it up on a desk for a mini arcade setup.',
		images: {
			classic: {
				src: 'images/tablet/classic-landscape.jpg',
				alt: 'Classic 1989 theme on tablet',
				aspect: 'landscape'
			},
			brick: {
				src: 'images/tablet/brick-landscape.jpg',
				alt: 'Brick Classic Yellow theme on tablet',
				aspect: 'landscape'
			},
			modern: {
				src: 'images/tablet/modern-landscape.jpg',
				alt: 'Modern theme on tablet',
				aspect: 'landscape'
			}
		}
	},
	{
		id: 'pc',
		label: 'PC',
		headline: 'Play With a Keyboard on Windows',
		description:
			'Available through Google Play Games on PC. Use arrow keys, WASD, or a plugged-in gamepad and remap any key you want.',
		images: {
			classic: {
				src: 'images/pc/gameplay-pc.jpg',
				alt: 'Falling Blocks on Google Play Games on PC',
				aspect: 'landscape'
			},
			brick: {
				src: 'images/tablet/brick-landscape.jpg',
				alt: 'Brick Classic Yellow style on PC screen',
				aspect: 'landscape'
			},
			modern: {
				src: 'images/tablet/modern-landscape.jpg',
				alt: 'Modern style on PC screen',
				aspect: 'landscape'
			}
		}
	}
];

export const FAQ_ITEMS = [
	{
		id: 'offline',
		q: 'Can I play offline, or do I need an account?',
		a: 'You can play every mode offline with no account required. If you want to save your top scores to the global leaderboards, you can sign in with Google Play Games Services anytime.'
	},
	{
		id: 'leaderboards',
		q: 'How do high scores and leaderboards work?',
		a: 'Your local high scores are always saved on your device. Sign in with Google Play Games to submit your scores and compare ranks with other players.'
	},
	{
		id: 'controllers',
		q: 'Does it support gamepads and keyboards?',
		a: 'Yes. Pair a Bluetooth or USB controller on Android, or play with a keyboard on Android and Google Play Games on PC. You can change the key bindings in Settings.'
	},
	{
		id: 'free',
		q: 'Is the game free?',
		a: 'It is free to download and play, with no lives, stamina bars, or locked modes. If you prefer no ads, there is an optional one-time purchase to remove them.'
	}
];

export const CHANGELOG_RELEASES = [
	{
		version: 'v1.2',
		date: '2026',
		tag: 'Latest',
		title: 'Brick Classic LCD & Refreshed Layouts',
		changes: [
			'Added the Brick Classic pocket handheld mode with 10 shell colors including Classic Yellow',
			'Refreshed layouts for phones, foldables, tablets, and Google Play Games on PC',
			'Added Google Play Games Services sign-in for online leaderboards',
			'Smoother on-screen touch controls and easier button resizing'
		]
	},
	{
		version: 'v1.1',
		date: '2026',
		tag: 'Update',
		title: 'Modern Ruleset, NOVA Burst & Retro Audio',
		changes: [
			'Added Modern & NOVA gameplay with Hold, Hard Drop, Ghost, Sprint 40L, Ultra, and Master',
			'Added original 8-bit background music and arcade sound effects',
			'Expanded gamepad and keyboard remapping options'
		]
	},
	{
		version: 'v1.0',
		date: '2026',
		tag: 'Launch',
		title: 'First Release',
		changes: [
			'Classic 1989 falling-block gameplay in Marathon and 25-Line Challenge',
			'Offline play with local high scores saved on device',
			'Gamepad and keyboard support on Android'
		]
	}
];
