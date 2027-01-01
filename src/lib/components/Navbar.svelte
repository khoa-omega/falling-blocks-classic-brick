<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Button } from '$lib/components/ui/button';
	import * as ToggleGroup from '$lib/components/ui/toggle-group';
	import GooglePlayBadge from '$lib/components/GooglePlayBadge.svelte';
	import { themeState, THEME_OPTIONS, type GameTheme } from '$lib/state/theme.svelte';
	import MenuIcon from '@lucide/svelte/icons/menu';
	import XIcon from '@lucide/svelte/icons/x';

	let mobileMenuOpen = $state(false);

	function handleThemeChange(val: string) {
		if (val === 'classic' || val === 'brick' || val === 'modern') {
			themeState.set(val as GameTheme);
		}
	}

	const navLinks = [
		{ label: 'Modes', href: `${resolve('/')}#modes` },
		{ label: 'Devices', href: `${resolve('/')}#devices` },
		{ label: 'Support', href: resolve('/support') },
		{ label: 'Updates', href: resolve('/changelog') }
	];
</script>

<header class="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
	<div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
		<!-- Brand -->
		<a href={resolve('/')} class="flex items-center gap-2.5">
			<img
				src={asset('images/logo.png')}
				alt="Falling Blocks: Classic Brick logo"
				class="size-10 rounded-xl border border-border object-cover shadow-xs"
			/>
			<div class="leading-tight">
				<div class="font-pixel text-[11px] tracking-tight text-foreground sm:text-xs">
					FALLING BLOCKS
				</div>
				<div class="mt-0.5 text-[11px] font-medium text-primary">
					Classic Brick
				</div>
			</div>
		</a>

		<!-- Live 3-Skin Switcher -->
		<div class="hidden items-center gap-2 lg:flex">
			<span class="font-pixel text-[9px] text-muted-foreground uppercase">LOOK:</span>
			<ToggleGroup.Root
				type="single"
				value={themeState.current}
				onValueChange={handleThemeChange}
				variant="outline"
				size="sm"
			>
				{#each THEME_OPTIONS as opt (opt.id)}
					<ToggleGroup.Item value={opt.id} aria-label={`Switch to ${opt.label} style`} class="px-2.5 text-xs font-medium">
						{opt.shortLabel}
					</ToggleGroup.Item>
				{/each}
			</ToggleGroup.Root>
		</div>

		<!-- Desktop Nav + Google Play Badge -->
		<nav class="hidden items-center gap-1 md:flex" aria-label="Main navigation">
			{#each navLinks as link (link.href)}
				<a
					href={link.href}
					class={[
						'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
						page.url.pathname === link.href
							? 'bg-secondary text-foreground'
							: 'text-muted-foreground hover:text-foreground'
					]}
				>
					{link.label}
				</a>
			{/each}
			<GooglePlayBadge size="sm" class="ml-2" />
		</nav>

		<!-- Mobile Menu Toggle -->
		<div class="flex items-center gap-2 md:hidden">
			<Button
				variant="ghost"
				size="icon"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
			>
				{#if mobileMenuOpen}
					<XIcon />
				{:else}
					<MenuIcon />
				{/if}
			</Button>
		</div>
	</div>

	<!-- Compact Skin Switcher on Mobile/Tablet -->
	<div class="border-t border-border/60 bg-card/50 px-4 py-2 lg:hidden">
		<div class="mx-auto flex max-w-6xl items-center justify-between gap-2">
			<span class="font-pixel text-[9px] text-muted-foreground uppercase">TRY LOOK:</span>
			<ToggleGroup.Root
				type="single"
				value={themeState.current}
				onValueChange={handleThemeChange}
				variant="outline"
				size="sm"
			>
				{#each THEME_OPTIONS as opt (opt.id)}
					<ToggleGroup.Item value={opt.id} class="px-2.5 text-xs">
						{opt.shortLabel}
					</ToggleGroup.Item>
				{/each}
			</ToggleGroup.Root>
		</div>
	</div>

	<!-- Mobile Nav Drawer -->
	{#if mobileMenuOpen}
		<div class="border-t border-border bg-card px-4 py-4 md:hidden">
			<div class="flex flex-col gap-2">
				{#each navLinks as link (link.href)}
					<a
						href={link.href}
						onclick={() => (mobileMenuOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
					>
						{link.label}
					</a>
				{/each}
				<div class="pt-2">
					<GooglePlayBadge size="md" />
				</div>
			</div>
		</div>
	{/if}
</header>
