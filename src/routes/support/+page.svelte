<script lang="ts">
	import { resolve } from '$app/paths';
	import * as Card from '$lib/components/ui/card';
	import * as Accordion from '$lib/components/ui/accordion';
	import * as Alert from '$lib/components/ui/alert';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import GooglePlayBadge from '$lib/components/GooglePlayBadge.svelte';
	import { FAQ_ITEMS, SUPPORT_EMAIL } from '$lib/data/site';
	import WifiOffIcon from '@lucide/svelte/icons/wifi-off';
	import Gamepad2Icon from '@lucide/svelte/icons/gamepad-2';
	import MailIcon from '@lucide/svelte/icons/mail';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import InfoIcon from '@lucide/svelte/icons/info';
</script>

<svelte:head>
	<title>Support & FAQ — Falling Blocks: Classic Brick</title>
	<meta
		name="description"
		content="Help with controllers, keyboards, offline play, and common questions for Falling Blocks: Classic Brick."
	/>
</svelte:head>

<div class="mx-auto flex max-w-4xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-14">
	<div class="flex flex-col gap-3">
		<Button href={resolve('/')} variant="ghost" size="sm" class="w-fit -ml-2">
			<ArrowLeftIcon data-icon="inline-start" />
			Back to Home
		</Button>
		<Badge variant="outline" class="w-fit font-pixel text-[9px]">HELP</Badge>
		<h1 class="font-pixel text-2xl leading-snug text-foreground sm:text-3xl">
			SUPPORT & FAQ
		</h1>
		<p class="max-w-2xl text-sm text-muted-foreground sm:text-base">
			Quick setup notes for controllers, keyboards, and offline play. If something looks broken,
			send us an email below.
		</p>
	</div>

	<!-- Quick Guides -->
	<div class="grid gap-5 md:grid-cols-2">
		<Card.Root class="brick-shadow">
			<Card.Header>
				<Gamepad2Icon class="mb-2 size-5 text-primary" />
				<Card.Title class="font-display text-lg">Gamepads & Keyboards</Card.Title>
				<Card.Description>Works on phones, tablets, and PC.</Card.Description>
			</Card.Header>
			<Card.Content class="flex flex-col gap-2 text-sm text-muted-foreground">
				<p><strong class="text-foreground">Controllers:</strong> Pair a Bluetooth or USB gamepad in Android Settings, then open the game. The D-pad and buttons work right away.</p>
				<p><strong class="text-foreground">Keyboards:</strong> Move with Arrow keys or WASD, rotate with Z or X, and drop with Space.</p>
				<p><strong class="text-foreground">Custom layout:</strong> Resize touch buttons or remap keys under <strong>Settings → Controls</strong>.</p>
			</Card.Content>
		</Card.Root>

		<Card.Root class="brick-shadow">
			<Card.Header>
				<WifiOffIcon class="mb-2 size-5 text-primary" />
				<Card.Title class="font-display text-lg">Offline Play & Leaderboards</Card.Title>
				<Card.Description>Play offline anytime, or sign in to compete.</Card.Description>
			</Card.Header>
			<Card.Content class="flex flex-col gap-2 text-sm text-muted-foreground">
				<p><strong class="text-foreground">Play offline:</strong> Marathon, 25-Line Challenge, Modern NOVA, and Brick Classic all work in airplane mode.</p>
				<p><strong class="text-foreground">Leaderboards:</strong> Sign in with Google Play Games Services to submit your high scores and check your global rank.</p>
				<p><strong class="text-foreground">Ad-free option:</strong> If you buy the one-time ad removal, your purchase stays tied to your Google Play account.</p>
			</Card.Content>
		</Card.Root>
	</div>

	<!-- FAQ -->
	<section class="flex flex-col gap-4">
		<h2 class="font-display text-2xl font-bold text-foreground">Common Questions</h2>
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

	<!-- Contact -->
	<Alert.Root>
		<InfoIcon class="size-4" />
		<Alert.Title>Need help or found a bug?</Alert.Title>
		<Alert.Description class="mt-2 flex flex-col gap-4">
			<p>
				Email us your phone model and what happened. Every message goes straight to the developer.
			</p>
			<div class="flex flex-wrap items-center gap-3">
				<Button href={`mailto:${SUPPORT_EMAIL}?subject=Falling%20Blocks%20Support`} size="sm">
					<MailIcon data-icon="inline-start" />
					Email {SUPPORT_EMAIL}
				</Button>
				<GooglePlayBadge size="sm" />
				<Button href={resolve('/privacy-policy')} variant="ghost" size="sm">
					Privacy Policy
				</Button>
				<Button href={resolve('/terms')} variant="ghost" size="sm">
					Terms
				</Button>
			</div>
		</Alert.Description>
	</Alert.Root>
</div>
