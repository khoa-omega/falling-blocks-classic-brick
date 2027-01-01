<script lang="ts">
	import { resolve } from '$app/paths';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import { Separator } from '$lib/components/ui/separator';
	import { SUPPORT_EMAIL } from '$lib/data/site';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
</script>

<svelte:head>
	<title>Terms & Conditions — Falling Blocks: Classic Brick</title>
	<meta
		name="description"
		content="Terms and Conditions governing your use of Falling Blocks: Classic Brick (khoa.omega.tetris) and optional one-time in-app purchases."
	/>
</svelte:head>

<div class="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-14">
	<div class="flex flex-col gap-3">
		<Button href={resolve('/')} variant="ghost" size="sm" class="w-fit -ml-2">
			<ArrowLeftIcon data-icon="inline-start" />
			Back to Home
		</Button>
		<Badge variant="outline" class="w-fit font-pixel text-[9px]">LEGAL</Badge>
		<h1 class="font-pixel text-2xl leading-snug text-foreground sm:text-3xl">
			TERMS &amp; CONDITIONS
		</h1>
		<p class="text-sm text-muted-foreground">
			App: <strong class="text-foreground">Falling Blocks: Classic Brick</strong>
			(<code class="rounded bg-muted px-1.5 py-0.5 font-sans text-xs">khoa.omega.tetris</code>) ·
			Effective Date: December 30, 2026
		</p>
	</div>

	<Card.Root class="brick-shadow">
		<Card.Content class="flex flex-col gap-6 pt-6 text-sm leading-relaxed text-foreground sm:text-[15px]">
			<p class="text-muted-foreground">
				By downloading or using <strong class="text-foreground">Falling Blocks: Classic Brick</strong>
				("the App"), you agree to these Terms and Conditions. If you do not agree, please do not use the App.
			</p>

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">1. License to Use</h2>
				<p class="text-muted-foreground">
					We grant you a limited, non-exclusive, non-transferable, revocable license to download and use the
					App on compatible Android devices for your personal, non-commercial entertainment.
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">2. Acceptable Use</h2>
				<p>You agree not to:</p>
				<ul class="flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground">
					<li>Reverse engineer, decompile, disassemble, or attempt to extract the App's source code except as permitted by law.</li>
					<li>Modify, tamper with, or distribute unauthorized versions of the App.</li>
					<li>Interfere with advertisements, in-app purchase verification, or Google Play services integrated into the App.</li>
					<li>Submit manipulated, automated, or falsified scores to Google Play Games Services leaderboards or achievements.</li>
				</ul>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">3. Advertisements &amp; In-App Purchases</h2>
				<p class="text-muted-foreground">
					The App is supported by advertisements provided through Google AdMob. You may optionally purchase a
					one-time, non-consumable <strong class="text-foreground">Remove Ads</strong> upgrade through Google
					Play Billing to disable banner and app open ads.
				</p>
				<ul class="flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground">
					<li>All billing, pricing, taxes, and refund requests are processed by Google Play under Google Play's Terms of Service and refund policies.</li>
					<li>If you reinstall the App or switch devices using the same Google account, you can restore your purchase via <strong class="text-foreground">Restore Purchases</strong> in Settings.</li>
				</ul>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">4. Local Data, Replays &amp; Play Games Services</h2>
				<p class="text-muted-foreground">
					Game progress, high scores, settings, and replays are stored locally on your device. You are
					responsible for backing up any exported replay files you wish to keep. We are not liable for loss of
					local data caused by clearing app storage, uninstalling the App, or device failure.
				</p>
				<p class="text-muted-foreground">
					Optional online leaderboards and achievements are powered by
					<strong class="text-foreground">Google Play Games Services</strong> and are subject to Google Play's
					Terms of Service. Availability of online rankings and profile features depends on your Google Play
					Games account and network connectivity.
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">5. Intellectual Property</h2>
				<p class="text-muted-foreground">
					All original artwork, UI layouts, audio synthesis, code, and branding in the App are the property of
					<strong class="text-foreground">Khoa Omega</strong> or its licensors and are protected by applicable
					copyright laws.
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">6. Disclaimer of Warranties</h2>
				<p class="text-muted-foreground">
					The App is provided on an <strong class="text-foreground">"AS IS"</strong> and
					<strong class="text-foreground">"AS AVAILABLE"</strong> basis without warranties of any kind, either
					express or implied. We do not guarantee that the App will always be error-free, uninterrupted, or
					compatible with every device configuration.
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">7. Limitation of Liability</h2>
				<p class="text-muted-foreground">
					To the maximum extent permitted by law, <strong class="text-foreground">Khoa Omega</strong> shall
					not be liable for any indirect, incidental, or consequential damages arising from your use of or
					inability to use the App.
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">8. Changes to These Terms</h2>
				<p class="text-muted-foreground">
					We may update these Terms and Conditions from time to time. Continued use of the App after changes
					are posted constitutes your acceptance of the revised Terms.
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">9. Contact Us</h2>
				<p class="text-muted-foreground">
					If you have questions about these Terms and Conditions, please contact us at
					<a href={`mailto:${SUPPORT_EMAIL}`} class="text-primary underline underline-offset-4">
						{SUPPORT_EMAIL}
					</a>.
				</p>
			</section>
		</Card.Content>

		<Card.Footer class="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
			<Button href={resolve('/privacy-policy')} variant="outline" size="sm">
				Read Privacy Policy
			</Button>
			<Button href={resolve('/support')} variant="ghost" size="sm">
				Support &amp; FAQ
			</Button>
		</Card.Footer>
	</Card.Root>
</div>
