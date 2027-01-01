<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { Separator } from '$lib/components/ui/separator';
	import GooglePlayBadge from '$lib/components/GooglePlayBadge.svelte';
	import { SUPPORT_EMAIL } from '$lib/data/site';
</script>

<footer class="mt-16 border-t border-border/80 bg-card/60 pb-24 md:pb-12">
	<div class="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
		<div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
			<!-- Brand -->
			<div class="flex flex-col gap-3 sm:col-span-2">
				<div class="flex items-center gap-2.5">
					<img
						src={asset('images/logo.png')}
						alt="Falling Blocks: Classic Brick"
						class="size-10 rounded-xl border border-border"
					/>
					<div>
						<div class="font-pixel text-xs text-foreground">FALLING BLOCKS</div>
						<div class="text-xs text-muted-foreground">Classic Brick · Play Offline Anywhere</div>
					</div>
				</div>
				<div class="pt-1">
					<GooglePlayBadge size="sm" />
				</div>
			</div>

			<!-- Explore -->
			<div class="flex flex-col gap-2.5">
				<h3 class="font-pixel text-[10px] text-foreground uppercase">Explore</h3>
				<a href={`${resolve('/')}#modes`} class="text-sm text-muted-foreground hover:text-primary">Game Modes</a>
				<a href={`${resolve('/')}#devices`} class="text-sm text-muted-foreground hover:text-primary">Phones, Tablets & PC</a>
				<a href={resolve('/support')} class="text-sm text-muted-foreground hover:text-primary">Support & FAQ</a>
				<a href={resolve('/changelog')} class="text-sm text-muted-foreground hover:text-primary">Updates</a>
			</div>

			<!-- Legal -->
			<div class="flex flex-col gap-2.5">
				<h3 class="font-pixel text-[10px] text-foreground uppercase">Legal & Contact</h3>
				<a
					href={resolve('/privacy-policy')}
					class="text-sm text-muted-foreground hover:text-primary"
				>
					Privacy Policy
				</a>
				<a
					href={resolve('/terms')}
					class="text-sm text-muted-foreground hover:text-primary"
				>
					Terms & Conditions
				</a>
				<a href={`mailto:${SUPPORT_EMAIL}`} class="text-sm text-muted-foreground hover:text-primary">
					{SUPPORT_EMAIL}
				</a>
			</div>
		</div>

		<Separator class="my-7" />

		<div class="flex flex-col items-start justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center">
			<p>© {new Date().getFullYear()} Falling Blocks: Classic Brick.</p>
			<p>Google Play and the Google Play logo are trademarks of Google LLC.</p>
		</div>
	</div>
</footer>
