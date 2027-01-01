<script lang="ts">
	import './layout.css';
	import { asset } from '$app/paths';
	import type { LayoutProps } from './$types';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import GooglePlayBadge from '$lib/components/GooglePlayBadge.svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/png" href={asset('images/logo.png')} />
	<meta property="og:site_name" content="Falling Blocks: Classic Brick" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content={asset('images/feature-graphic.png')} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Navbar />

	<main class="flex-1">
		{@render children()}
	</main>

	<Footer />

	<!-- Sticky Mobile Download Bar with Official-Style Google Play Badge -->
	<div class="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 px-4 py-2 backdrop-blur-md md:hidden">
		<div class="mx-auto flex max-w-lg items-center justify-between gap-3">
			<div class="flex min-w-0 items-center gap-2.5">
				<img
					src={asset('images/logo.png')}
					alt="Falling Blocks icon"
					class="size-9 shrink-0 rounded-lg border border-border"
				/>
				<div class="min-w-0">
					<div class="truncate font-display text-sm font-bold text-foreground">Falling Blocks</div>
					<div class="truncate text-xs text-muted-foreground">Free · Offline · Android</div>
				</div>
			</div>
			<GooglePlayBadge size="sm" />
		</div>
	</div>
</div>
