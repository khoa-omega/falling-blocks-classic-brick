<script lang="ts">
	import { asset } from '$app/paths';
	import { PLAY_STORE_URL } from '$lib/data/site';

	let {
		size = 'md',
		class: className = ''
	}: {
		size?: 'sm' | 'md' | 'lg';
		class?: string;
	} = $props();

	const heightClass = $derived(
		size === 'sm' ? 'h-9 sm:h-10' : size === 'lg' ? 'h-14 sm:h-15' : 'h-12 sm:h-13'
	);
</script>

<a
	href={PLAY_STORE_URL}
	target="_blank"
	rel="noopener noreferrer"
	aria-label="Get Falling Blocks: Classic Brick on Google Play"
	class={[
		'inline-flex shrink-0 items-center transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-98 focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		className
	]}
>
	<!-- Replace static/images/google-play-badge.svg with the official PNG from Google Play Badge Generator anytime -->
	<img
		src={asset('images/google-play-badge.svg')}
		alt="Get it on Google Play"
		class={['block w-auto drop-shadow-md', heightClass]}
	/>
</a>
