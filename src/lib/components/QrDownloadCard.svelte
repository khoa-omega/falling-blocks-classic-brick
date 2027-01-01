<script lang="ts">
	import { onMount } from 'svelte';
	import QRCode from 'qrcode';
	import { PLAY_STORE_URL } from '$lib/data/site';
	import SmartphoneIcon from '@lucide/svelte/icons/smartphone';

	let qrDataUrl = $state('');

	onMount(async () => {
		try {
			qrDataUrl = await QRCode.toDataURL(PLAY_STORE_URL, {
				width: 176,
				margin: 2,
				color: {
					dark: '#111827',
					light: '#ffffff'
				}
			});
		} catch {
			// Ignore QR generation errors
		}
	});
</script>

<div class="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-card/90 p-4 text-center shadow-sm">
	{#if qrDataUrl}
		<img
			src={qrDataUrl}
			alt="QR code to download Falling Blocks: Classic Brick on Google Play"
			class="size-36 rounded-xl border border-border bg-white p-1.5"
		/>
	{:else}
		<div class="flex size-36 items-center justify-center rounded-xl border border-border bg-muted text-xs text-muted-foreground">
			Loading QR...
		</div>
	{/if}
	<div class="flex items-center gap-1.5 text-xs font-semibold text-foreground">
		<SmartphoneIcon class="size-3.5 text-primary" />
		<span>Scan to Install on Android</span>
	</div>
	<p class="text-[11px] text-muted-foreground">Or play on Windows via Google Play Games on PC</p>
</div>
