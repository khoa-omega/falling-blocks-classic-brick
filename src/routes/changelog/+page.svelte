<script lang="ts">
	import { resolve } from '$app/paths';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import GooglePlayBadge from '$lib/components/GooglePlayBadge.svelte';
	import { CHANGELOG_RELEASES } from '$lib/data/site';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import CheckCircle2Icon from '@lucide/svelte/icons/check-circle-2';
</script>

<svelte:head>
	<title>Updates — Falling Blocks: Classic Brick</title>
	<meta
		name="description"
		content="Release history for Falling Blocks: Classic Brick on Android and Google Play Games on PC."
	/>
</svelte:head>

<div class="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
	<div class="flex flex-col gap-3">
		<Button href={resolve('/')} variant="ghost" size="sm" class="w-fit -ml-2">
			<ArrowLeftIcon data-icon="inline-start" />
			Back to Home
		</Button>
		<Badge variant="outline" class="w-fit font-pixel text-[9px]">RELEASE NOTES</Badge>
		<h1 class="font-pixel text-2xl leading-snug text-foreground sm:text-3xl">
			UPDATES
		</h1>
		<p class="max-w-xl text-sm text-muted-foreground sm:text-base">
			Recent changes, new themes, and layout improvements.
		</p>
	</div>

	<div class="flex flex-col gap-5">
		{#each CHANGELOG_RELEASES as rel (rel.version)}
			<Card.Root class="brick-shadow">
				<Card.Header>
					<div class="flex flex-wrap items-center gap-2">
						<Badge class="font-pixel text-[9px]">{rel.version}</Badge>
						<Badge variant="secondary" class="text-xs">{rel.tag}</Badge>
						<span class="text-xs text-muted-foreground">{rel.date}</span>
					</div>
					<Card.Title class="pt-1 font-display text-xl">{rel.title}</Card.Title>
				</Card.Header>
				<Card.Content>
					<ul class="flex flex-col gap-2">
						{#each rel.changes as item (item)}
							<li class="flex items-start gap-2.5 text-sm text-muted-foreground">
								<CheckCircle2Icon class="mt-0.5 size-4 shrink-0 text-primary" />
								<span>{item}</span>
							</li>
						{/each}
					</ul>
				</Card.Content>
			</Card.Root>
		{/each}
	</div>

	<div class="flex flex-wrap items-center gap-4">
		<GooglePlayBadge size="md" />
		<Button href={resolve('/support')} variant="outline">Support & FAQ</Button>
	</div>
</div>
