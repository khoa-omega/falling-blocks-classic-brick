<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import * as Tabs from '$lib/components/ui/tabs';
	import * as Accordion from '$lib/components/ui/accordion';
	import * as Dialog from '$lib/components/ui/dialog';
	import PlayableHandheld from '$lib/components/PlayableHandheld.svelte';
	import Soundboard from '$lib/components/Soundboard.svelte';
	import QrDownloadCard from '$lib/components/QrDownloadCard.svelte';
	import GooglePlayBadge from '$lib/components/GooglePlayBadge.svelte';
	import { themeState, THEME_OPTIONS, type GameTheme } from '$lib/state/theme.svelte';
	import { GAME_MODES, DEVICE_SHOWCASE, FAQ_ITEMS } from '$lib/data/site';

	import Gamepad2Icon from '@lucide/svelte/icons/gamepad-2';
	import WifiOffIcon from '@lucide/svelte/icons/wifi-off';
	import SparklesIcon from '@lucide/svelte/icons/sparkles';
	import CheckCircle2Icon from '@lucide/svelte/icons/check-circle-2';
	import ExpandIcon from '@lucide/svelte/icons/expand';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import TrophyIcon from '@lucide/svelte/icons/trophy';
	import MonitorSmartphoneIcon from '@lucide/svelte/icons/monitor-smartphone';
	import SlidersHorizontalIcon from '@lucide/svelte/icons/sliders-horizontal';

	let handheldRef = $state<{ startPlaying: () => void } | null>(null);
	let lightboxOpen = $state(false);
	let lightboxSrc = $state('');
	let lightboxTitle = $state('');
	let lightboxWide = $state(false);

	const SKIN_CARDS: ReadonlyArray<{
		id: GameTheme;
		title: string;
		subtitle: string;
		preview: string;
	}> = [
		{
			id: 'classic',
			title: 'Classic 1989',
			subtitle: 'Crisp retro blocks on a dark arcade screen.',
			preview: 'images/phone/classic-gameplay.jpg'
		},
		{
			id: 'brick',
			title: 'Brick Classic',
			subtitle: 'Classic Yellow shell with a crisp dot-matrix LCD screen.',
			preview: 'images/phone/brick-portrait.jpg'
		},
		{
			id: 'modern',
			title: 'Modern Glow',
			subtitle: 'Clean dark surfaces with bright neon blocks.',
			preview: 'images/phone/modern-portrait.jpg'
		}
	];

	function resolveAsset(path: string): string {
		return asset(path as Parameters<typeof asset>[0]);
	}

	function openLightbox(src: string, title: string, wide = false) {
		lightboxSrc = resolveAsset(src);
		lightboxTitle = title;
		lightboxWide = wide;
		lightboxOpen = true;
	}

	function jumpToMiniGame() {
		const el = document.getElementById('playable-demo');
		el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
		handheldRef?.startPlaying();
	}
</script>

<svelte:head>
	<title>Falling Blocks: Classic Brick — Retro Brick Game for Android & PC</title>
	<meta
		name="description"
		content="Play Falling Blocks: Classic Brick offline on Android and PC. Includes Marathon and 25-Line Challenge, 3 switchable retro and modern looks, original 8-bit audio, and controller support."
	/>
</svelte:head>

<!-- =======================================================================
     HERO SECTION
     ======================================================================= -->
<section class="relative overflow-hidden pt-8 pb-14 sm:pt-14 sm:pb-20">
	<!-- Subtle floating pixel block accent -->
	<div class="pointer-events-none absolute top-14 left-6 hidden opacity-15 xl:block animate-float-slow" aria-hidden="true">
		<div class="grid grid-cols-3 gap-1">
			<div></div>
			<div class="size-5 rounded-xs bg-primary"></div>
			<div></div>
			<div class="size-5 rounded-xs bg-primary"></div>
			<div class="size-5 rounded-xs bg-primary"></div>
			<div class="size-5 rounded-xs bg-primary"></div>
		</div>
	</div>

	<div class="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
		<!-- Left: Direct, human copy & Google Play Badge -->
		<div class="flex flex-col gap-6 lg:col-span-7">
			<div class="flex flex-wrap items-center gap-2">
				<Badge variant="secondary" class="font-pixel text-[9px]">ANDROID & PC</Badge>
				<Badge variant="outline" class="text-xs">Offline Play · Play Games Leaderboards</Badge>
			</div>

			<h1 class="font-pixel text-2xl leading-snug tracking-tight text-foreground sm:text-4xl lg:text-[40px]">
				CLASSIC BRICKS,
				<span class="mt-2 block text-primary">RIGHT IN YOUR POCKET.</span>
			</h1>

			<p class="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
				Drop blocks, clear lines, and climb the Google Play Games leaderboards. Switch between
				<strong>Classic 1989</strong>, <strong>Modern NOVA</strong>, and <strong>Brick Classic</strong>
				anytime, even when you are offline.
			</p>

			<!-- Primary CTAs -->
			<div class="flex flex-wrap items-center gap-4">
				<GooglePlayBadge size="lg" />

				<Button variant="secondary" size="lg" onclick={jumpToMiniGame} class="h-14 px-5 font-semibold">
					<Gamepad2Icon data-icon="inline-start" />
					Play Mini-Demo
				</Button>
			</div>

			<!-- Quick Perks -->
			<div class="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-4">
				<div class="flex items-center gap-2 rounded-xl border border-border/70 bg-card/70 px-3 py-2.5">
					<WifiOffIcon class="size-4 shrink-0 text-primary" />
					<span class="text-xs font-semibold text-foreground">100% Offline</span>
				</div>
				<div class="flex items-center gap-2 rounded-xl border border-border/70 bg-card/70 px-3 py-2.5">
					<SparklesIcon class="size-4 shrink-0 text-primary" />
					<span class="text-xs font-semibold text-foreground">3 Game Looks</span>
				</div>
				<div class="flex items-center gap-2 rounded-xl border border-border/70 bg-card/70 px-3 py-2.5">
					<Gamepad2Icon class="size-4 shrink-0 text-primary" />
					<span class="text-xs font-semibold text-foreground">Gamepad & Keys</span>
				</div>
				<div class="flex items-center gap-2 rounded-xl border border-border/70 bg-card/70 px-3 py-2.5">
					<TrophyIcon class="size-4 shrink-0 text-primary" />
					<span class="text-xs font-semibold text-foreground">Leaderboards</span>
				</div>
			</div>
		</div>

		<!-- Right: Live Playable Handheld -->
		<div id="playable-demo" class="lg:col-span-5">
			<PlayableHandheld bind:this={handheldRef} />
		</div>
	</div>
</section>

<!-- =======================================================================
     FEATURE BANNER SHOWCASE
     ======================================================================= -->
<section class="mx-auto max-w-6xl px-4 py-4 sm:px-6">
	<button
		type="button"
		onclick={() => openLightbox('images/feature-graphic.png', 'Falling Blocks: Classic Brick', true)}
		class="group relative block w-full overflow-hidden rounded-2xl border-2 border-border bg-card shadow-2xl"
	>
		<img
			src={asset('images/feature-graphic.png')}
			alt="Falling Blocks: Classic Brick artwork"
			class="aspect-[1024/500] w-full object-cover transition-transform duration-500 group-hover:scale-102"
		/>
		<div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-transparent"></div>
		<span class="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-background/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-xs">
			<ExpandIcon class="size-3.5" />
			View Full Image
		</span>
	</button>
</section>

<!-- =======================================================================
     PICK YOUR VIBE — FULL 9:16 PORTRAIT CARDS (NO CROPPING)
     ======================================================================= -->
<section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
	<div class="mb-8 flex flex-col gap-3">
		<Badge variant="outline" class="w-fit font-pixel text-[9px]">3 LOOKS INCLUDED</Badge>
		<h2 class="font-pixel text-xl leading-snug text-foreground sm:text-2xl">
			PICK YOUR VIBE
		</h2>
		<p class="max-w-xl text-sm text-muted-foreground sm:text-base">
			Every theme is built into the game. Tap any button below to switch this page and the playable
			demo to that style.
		</p>
	</div>

	<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
		{#each SKIN_CARDS as skin (skin.id)}
			<Card.Root
				class={[
					'brick-shadow flex flex-col overflow-hidden transition-all',
					themeState.current === skin.id ? 'ring-2 ring-primary' : 'hover:border-primary/60'
				]}
			>
				<button
					type="button"
					onclick={() => openLightbox(skin.preview, `${skin.title} Screenshot`)}
					class="group relative aspect-[9/16] w-full overflow-hidden border-b border-border bg-black/40"
				>
					<img
						src={resolveAsset(skin.preview)}
						alt={`${skin.title} full gameplay screen`}
						loading="lazy"
						class="size-full object-contain transition-transform duration-300 group-hover:scale-102"
					/>
					<span class="absolute right-2.5 bottom-2.5 flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur-xs">
						<ExpandIcon class="size-3" />
						Zoom
					</span>
				</button>

				<Card.Header>
					<div class="flex items-center justify-between gap-2">
						<Card.Title class="font-display text-lg">{skin.title}</Card.Title>
						{#if themeState.current === skin.id}
							<Badge class="font-pixel text-[8px]">ACTIVE</Badge>
						{/if}
					</div>
					<Card.Description>{skin.subtitle}</Card.Description>
				</Card.Header>

				<Card.Footer class="mt-auto">
					<Button
						variant={themeState.current === skin.id ? 'default' : 'outline'}
						class="w-full font-semibold"
						onclick={() => themeState.set(skin.id)}
					>
						<SparklesIcon data-icon="inline-start" />
						{themeState.current === skin.id ? 'Active Theme' : `Switch to ${skin.title}`}
					</Button>
				</Card.Footer>
			</Card.Root>
		{/each}
	</div>
</section>

<!-- =======================================================================
     GAME MODES (MARATHON & 25-LINE CHALLENGE)
     ======================================================================= -->
<section id="modes" class="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16">
	<div class="mb-8 flex flex-col gap-3">
		<Badge variant="outline" class="w-fit font-pixel text-[9px]">GAME MODES</Badge>
		<h2 class="font-pixel text-xl leading-snug text-foreground sm:text-2xl">
			FOUR WAYS TO PLAY
		</h2>
		<p class="max-w-xl text-sm text-muted-foreground sm:text-base">
			Classic Marathon, quick 25-line runs, high-speed Modern NOVA bursts, or old-school Brick
			handheld sessions.
		</p>
	</div>

	<Tabs.Root value={GAME_MODES[0].id} class="flex flex-col gap-6">
		<Tabs.List class="flex h-auto w-fit flex-wrap justify-start gap-1.5 bg-card/80 p-1.5">
			{#each GAME_MODES as mode (mode.id)}
				<Tabs.Trigger value={mode.id} class="px-4 py-2 text-xs font-semibold sm:text-sm">
					{mode.name}
				</Tabs.Trigger>
			{/each}
		</Tabs.List>

		{#each GAME_MODES as mode (mode.id)}
			<Tabs.Content value={mode.id}>
				<Card.Root class="brick-shadow overflow-hidden">
					<div class="grid items-center gap-6 p-6 lg:grid-cols-12 lg:p-8">
						<div class="flex flex-col gap-4 lg:col-span-7">
							<Badge variant="secondary" class="w-fit font-pixel text-[8px]">{mode.badge}</Badge>
							<h3 class="font-display text-2xl font-bold text-foreground sm:text-3xl">
								{mode.name}
							</h3>
							<p class="text-sm leading-relaxed text-muted-foreground sm:text-base">
								{mode.summary}
							</p>
							<ul class="flex flex-col gap-2.5 pt-1">
								{#each mode.highlights as point (point)}
									<li class="flex items-start gap-2.5 text-sm text-foreground">
										<CheckCircle2Icon class="mt-0.5 size-4 shrink-0 text-primary" />
										<span>{point}</span>
									</li>
								{/each}
							</ul>
							<div class="pt-2">
								<GooglePlayBadge size="md" />
							</div>
						</div>

						<div class="flex justify-center lg:col-span-5">
							<button
								type="button"
								onclick={() => openLightbox(mode.screenshot, `${mode.name} Mode`)}
								class="group relative max-h-[400px] overflow-hidden rounded-2xl border-2 border-border bg-muted shadow-xl"
							>
								<img
									src={resolveAsset(mode.screenshot)}
									alt={mode.screenshotAlt}
									loading="lazy"
									class="max-h-[400px] w-auto object-contain transition-transform duration-300 group-hover:scale-102"
								/>
								<span class="absolute right-2.5 bottom-2.5 flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-medium text-foreground">
									<ExpandIcon class="size-3" />
									Zoom
								</span>
							</button>
						</div>
					</div>
				</Card.Root>
			</Tabs.Content>
		{/each}
	</Tabs.Root>
</section>

<!-- =======================================================================
     CUSTOM CONTROLS LAYOUT EDITOR SHOWCASE
     ======================================================================= -->
<section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
	<Card.Root class="brick-shadow overflow-hidden">
		<div class="grid items-center gap-8 p-6 lg:grid-cols-12 lg:p-8">
			<div class="flex flex-col gap-4 lg:col-span-5">
				<div class="flex items-center gap-2">
					<SlidersHorizontalIcon class="size-5 text-primary" />
					<Badge variant="outline" class="font-pixel text-[9px]">CUSTOM CONTROLS</Badge>
				</div>
				<h2 class="font-pixel text-xl leading-snug text-foreground sm:text-2xl">
					MAKE THE PAD FIT YOUR HANDS
				</h2>
				<p class="text-sm leading-relaxed text-muted-foreground sm:text-base">
					Drag any button wherever your thumbs naturally rest, resize the D-pad or action cluster,
					and save separate layouts for portrait and landscape.
				</p>
				<ul class="flex flex-col gap-2.5 pt-1">
					<li class="flex items-start gap-2.5 text-sm text-foreground">
						<CheckCircle2Icon class="mt-0.5 size-4 shrink-0 text-primary" />
						<span>Free-drag placement for every button on screen</span>
					</li>
					<li class="flex items-start gap-2.5 text-sm text-foreground">
						<CheckCircle2Icon class="mt-0.5 size-4 shrink-0 text-primary" />
						<span>Independent layouts saved for portrait and landscape</span>
					</li>
					<li class="flex items-start gap-2.5 text-sm text-foreground">
						<CheckCircle2Icon class="mt-0.5 size-4 shrink-0 text-primary" />
						<span>One tap to reset back to the default handheld layout</span>
					</li>
				</ul>
			</div>

			<div class="lg:col-span-7">
				<Tabs.Root value="portrait" class="flex flex-col gap-4">
					<Tabs.List class="flex h-auto w-fit gap-1.5 bg-muted/70 p-1">
						<Tabs.Trigger value="portrait" class="px-4 py-1.5 text-xs font-semibold sm:text-sm">
							Portrait Editor
						</Tabs.Trigger>
						<Tabs.Trigger value="landscape" class="px-4 py-1.5 text-xs font-semibold sm:text-sm">
							Landscape Editor
						</Tabs.Trigger>
					</Tabs.List>

					<Tabs.Content value="portrait" class="flex justify-center">
						<button
							type="button"
							onclick={() =>
								openLightbox('images/phone/custom-layout-portrait.jpg', 'Custom Controls — Portrait Editor', false)}
							class="group relative overflow-hidden rounded-2xl border-2 border-border bg-black/40 shadow-xl"
						>
							<img
								src={asset('images/phone/custom-layout-portrait.jpg')}
								alt="Custom controls layout editor in portrait mode"
								loading="lazy"
								class="max-h-[440px] w-auto object-contain transition-transform duration-300 group-hover:scale-102"
							/>
							<span class="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-medium text-foreground">
								<ExpandIcon class="size-3" />
								Zoom
							</span>
						</button>
					</Tabs.Content>

					<Tabs.Content value="landscape" class="flex justify-center">
						<button
							type="button"
							onclick={() =>
								openLightbox('images/phone/custom-layout-landscape.jpg', 'Custom Controls — Landscape Editor', true)}
							class="group relative overflow-hidden rounded-2xl border-2 border-border bg-black/40 shadow-xl"
						>
							<img
								src={asset('images/phone/custom-layout-landscape.jpg')}
								alt="Custom controls layout editor in landscape mode"
								loading="lazy"
								class="max-h-[360px] w-auto object-contain transition-transform duration-300 group-hover:scale-102"
							/>
							<span class="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-medium text-foreground">
								<ExpandIcon class="size-3" />
								Full Size
							</span>
						</button>
					</Tabs.Content>
				</Tabs.Root>
			</div>
		</div>
	</Card.Root>
</section>

<!-- =======================================================================
     INTERACTIVE RETRO SOUNDBOARD
     ======================================================================= -->
<section class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
	<Soundboard />
</section>

<!-- =======================================================================
     PLAY ON ANY SCREEN
     ======================================================================= -->
<section id="devices" class="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16">
	<div class="mb-8 flex flex-col gap-3">
		<div class="flex items-center gap-2">
			<MonitorSmartphoneIcon class="size-5 text-primary" />
			<Badge variant="outline" class="font-pixel text-[9px]">EVERY SCREEN</Badge>
		</div>
		<h2 class="font-pixel text-xl leading-snug text-foreground sm:text-2xl">
			PHONE, TABLET & PC
		</h2>
		<p class="max-w-xl text-sm text-muted-foreground sm:text-base">
			Touch controls, Bluetooth gamepads, or a desktop keyboard all work out of the box. Previewing
			the <strong>{THEME_OPTIONS.find((t) => t.id === themeState.current)?.label}</strong> theme.
		</p>
	</div>

	<Tabs.Root value="phone" class="flex flex-col gap-6">
		<Tabs.List class="flex h-auto w-fit flex-wrap justify-start gap-1.5 bg-card/80 p-1.5">
			{#each DEVICE_SHOWCASE as device (device.id)}
				<Tabs.Trigger value={device.id} class="px-4 py-2 text-xs font-semibold sm:text-sm">
					{device.label}
				</Tabs.Trigger>
			{/each}
		</Tabs.List>

		{#each DEVICE_SHOWCASE as device (device.id)}
			<Tabs.Content value={device.id}>
				<Card.Root class="brick-shadow overflow-hidden">
					<div class="grid items-center gap-6 p-6 lg:grid-cols-12 lg:p-8">
						<div class="flex flex-col gap-3 lg:col-span-5">
							<Badge variant="secondary" class="w-fit font-pixel text-[8px]">
								{device.label.toUpperCase()}
							</Badge>
							<h3 class="font-display text-2xl font-bold text-foreground">
								{device.headline}
							</h3>
							<p class="text-sm leading-relaxed text-muted-foreground">
								{device.description}
							</p>
						</div>

						<div class="flex justify-center lg:col-span-7">
							<button
								type="button"
								onclick={() =>
									openLightbox(
										device.images[themeState.current].src,
										`${device.label} Screenshot`,
										device.images[themeState.current].aspect === 'landscape'
									)}
								class="group relative overflow-hidden rounded-2xl border-2 border-border bg-muted shadow-xl"
							>
								<img
									src={resolveAsset(device.images[themeState.current].src)}
									alt={device.images[themeState.current].alt}
									loading="lazy"
									class={[
										'w-auto object-contain transition-transform duration-300 group-hover:scale-102',
										device.images[themeState.current].aspect === 'portrait' ? 'max-h-[440px]' : 'max-h-[360px]'
									]}
								/>
								<span class="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-medium text-foreground">
									<ExpandIcon class="size-3" />
									Full Size
								</span>
							</button>
						</div>
					</div>
				</Card.Root>
			</Tabs.Content>
		{/each}
	</Tabs.Root>
</section>

<!-- =======================================================================
     DOWNLOAD BANNER + DESKTOP QR CODE
     ======================================================================= -->
<section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
	<Card.Root class="brick-shadow neon-glow overflow-hidden border-primary/40">
		<div class="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
			<div class="flex flex-col gap-4 lg:col-span-8">
				<Badge class="w-fit font-pixel text-[9px]">GET THE APP</Badge>
				<h2 class="font-pixel text-xl leading-snug text-foreground sm:text-3xl">
					READY FOR ONE MORE RUN?
				</h2>
				<p class="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
					Grab <strong>Falling Blocks: Classic Brick</strong> free on Google Play. Open the app,
					hit start, and play.
				</p>
				<div class="flex flex-wrap items-center gap-4 pt-1">
					<GooglePlayBadge size="lg" />
					<Button href={resolve('/support')} variant="outline" size="lg">
						Help & FAQ
						<ArrowRightIcon data-icon="inline-end" />
					</Button>
				</div>
			</div>

			<div class="hidden justify-end lg:col-span-4 lg:flex">
				<QrDownloadCard />
			</div>
		</div>
	</Card.Root>
</section>

<!-- =======================================================================
     QUICK FAQ
     ======================================================================= -->
<section class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
	<div class="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
		<div>
			<Badge variant="outline" class="mb-2 font-pixel text-[9px]">FAQ</Badge>
			<h2 class="font-display text-2xl font-bold text-foreground sm:text-3xl">
				Common Questions
			</h2>
		</div>
		<Button href={resolve('/support')} variant="ghost" size="sm">
			More help
			<ArrowRightIcon data-icon="inline-end" />
		</Button>
	</div>

	<Accordion.Root type="single" class="rounded-xl border border-border bg-card/70 px-5">
		{#each FAQ_ITEMS as item (item.id)}
			<Accordion.Item value={item.id}>
				<Accordion.Trigger class="text-left text-sm font-semibold sm:text-base">
					{item.q}
				</Accordion.Trigger>
				<Accordion.Content class="text-sm leading-relaxed text-muted-foreground">
					{item.a}
				</Accordion.Content>
			</Accordion.Item>
		{/each}
	</Accordion.Root>
</section>

<!-- =======================================================================
     SCREENSHOT LIGHTBOX DIALOG
     ======================================================================= -->
<Dialog.Root bind:open={lightboxOpen}>
	<Dialog.Content class="w-[95vw] max-w-[95vw] sm:max-w-[92vw] lg:max-w-6xl p-3 sm:p-5">
		<Dialog.Header class="pr-8">
			<Dialog.Title class="font-display text-base sm:text-lg">{lightboxTitle}</Dialog.Title>
			<Dialog.Description class="sr-only">
				Full screenshot preview of Falling Blocks: Classic Brick
			</Dialog.Description>
		</Dialog.Header>
		{#if lightboxSrc}
			<div class="flex items-center justify-center overflow-hidden rounded-xl border border-border bg-black/50 p-2 sm:p-3">
				<img
					src={lightboxSrc}
					alt={lightboxTitle}
					class={[
						'max-h-[82vh] rounded-lg object-contain',
						lightboxWide ? 'w-full' : 'max-w-full w-auto'
					]}
				/>
			</div>
		{/if}
	</Dialog.Content>
</Dialog.Root>
