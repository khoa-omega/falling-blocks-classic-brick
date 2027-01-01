<script lang="ts">
	import { onDestroy } from 'svelte';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import { retroSynth, type SfxName, type TrackId } from '$lib/audio/synth';
	import Volume2Icon from '@lucide/svelte/icons/volume-2';
	import MusicIcon from '@lucide/svelte/icons/music';
	import SquareIcon from '@lucide/svelte/icons/square';
	import PlayIcon from '@lucide/svelte/icons/play';

	let activeSfx = $state<SfxName | null>(null);
	let playingTrack = $state<TrackId | null>(null);

	const SFX_BUTTONS: ReadonlyArray<{ id: SfxName; label: string }> = [
		{ id: 'move', label: 'MOVE' },
		{ id: 'rotate', label: 'SPIN' },
		{ id: 'drop', label: 'DROP' },
		{ id: 'lineClear', label: 'CLEAR' },
		{ id: 'quadClear', label: '4-LINE' },
		{ id: 'levelUp', label: 'LVL UP' }
	];

	const TRACKS: ReadonlyArray<{ id: TrackId; title: string }> = [
		{ id: 'pixel-pulse', title: 'Pixel Pulse' },
		{ id: 'brick-groove', title: 'Brick Groove' }
	];

	function triggerSfx(id: SfxName) {
		retroSynth.muted = false;
		retroSynth.playSfx(id);
		activeSfx = id;
		setTimeout(() => {
			if (activeSfx === id) activeSfx = null;
		}, 220);
	}

	function toggleTrack(id: TrackId) {
		retroSynth.muted = false;
		if (playingTrack === id) {
			retroSynth.stopTrack();
			playingTrack = null;
		} else {
			retroSynth.startTrack(id);
			playingTrack = id;
		}
	}

	onDestroy(() => {
		retroSynth.stopTrack();
	});
</script>

<Card.Root class="brick-shadow overflow-hidden">
	<Card.Header>
		<div class="flex flex-wrap items-center justify-between gap-2">
			<div class="flex items-center gap-2.5">
				<Volume2Icon class="size-5 text-primary" />
				<Card.Title class="font-pixel text-sm sm:text-base">SOUND CHECK</Card.Title>
			</div>
			<Badge variant="secondary" class="font-pixel text-[8px]">TAP ANY PAD</Badge>
		</div>
		<Card.Description>
			Original 8-bit sound effects and music made for the game. Tap a button to hear how it sounds.
		</Card.Description>
	</Card.Header>

	<Card.Content class="flex flex-col gap-4">
		<!-- Arcade SFX Pads -->
		<div class="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
			{#each SFX_BUTTONS as item (item.id)}
				<button
					type="button"
					onclick={() => triggerSfx(item.id)}
					class={[
						'flex h-14 items-center justify-center rounded-xl border-2 px-3 text-center transition active:scale-95',
						activeSfx === item.id
							? 'border-primary bg-primary text-primary-foreground shadow-md'
							: 'border-border bg-secondary/60 text-foreground hover:border-primary/80 hover:bg-secondary'
					]}
				>
					<span class="font-pixel text-[10px]">{item.label}</span>
				</button>
			{/each}
		</div>

		<!-- Music Preview Bar -->
		<div class="flex flex-col gap-3 rounded-xl border border-border bg-muted/50 p-3.5 sm:flex-row sm:items-center sm:justify-between">
			<div class="flex items-center gap-2.5">
				<MusicIcon class="size-4 shrink-0 text-primary" />
				<p class="text-sm font-medium text-foreground">Listen to two original music loops</p>
			</div>

			<div class="flex flex-wrap gap-2">
				{#each TRACKS as track (track.id)}
					<Button
						size="sm"
						variant={playingTrack === track.id ? 'default' : 'outline'}
						onclick={() => toggleTrack(track.id)}
					>
						{#if playingTrack === track.id}
							<SquareIcon data-icon="inline-start" />
							Stop {track.title}
						{:else}
							<PlayIcon data-icon="inline-start" />
							{track.title}
						{/if}
					</Button>
				{/each}
			</div>
		</div>
	</Card.Content>
</Card.Root>
