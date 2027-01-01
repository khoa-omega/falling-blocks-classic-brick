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
	<title>Privacy Policy — Falling Blocks: Classic Brick</title>
	<meta
		name="description"
		content="Privacy Policy for Falling Blocks: Classic Brick (khoa.omega.tetris), covering local storage, Google Play Games Services, Google AdMob, UMP consent, and Google Play Billing."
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
			PRIVACY POLICY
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
				This Privacy Policy explains how <strong class="text-foreground">Falling Blocks: Classic Brick</strong>
				("the App"), developed by <strong class="text-foreground">Khoa Omega</strong> ("we", "us", or "our"),
				collects, uses, and shares information when you use our Android application.
			</p>

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">1. Information We Collect Directly</h2>
				<p>
					We do <strong>not</strong> require you to create an account, and we do <strong>not</strong> operate
					our own backend servers to collect or store your personal information.
				</p>
				<p>
					The App stores gameplay data <strong>locally on your device only</strong>, such as:
				</p>
				<ul class="flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground">
					<li>Game settings and preferences (controls, audio, visual themes, and timing rules).</li>
					<li>Local high scores and saved replay files (which you can optionally export or import using Android's system file picker).</li>
					<li>A local cache indicating whether you have purchased the one-time ad-removal upgrade.</li>
				</ul>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">2. Third-Party Services &amp; Data Collection</h2>
				<p>
					The App uses trusted Google services to display advertisements, manage privacy consent, provide
					optional leaderboards and achievements, and process optional in-app purchases. These services may
					collect certain device, account, and usage information in accordance with their own privacy policies:
				</p>
				<ul class="flex list-disc flex-col gap-2.5 pl-5 text-muted-foreground">
					<li>
						<strong class="text-foreground">Google Play Games Services:</strong> Used for optional online
						leaderboards and achievements. Signing in is optional and the App can be played offline without
						signing in. When you sign in, Google Play Games Services processes your Play Games Player ID,
						gamer profile, and gameplay activity (such as submitted high scores and unlocked achievements) to
						display rankings and sync achievements. We do not receive your email address or store your Play
						Games data on our own servers. Learn more:
						<a
							href="https://policies.google.com/privacy"
							target="_blank"
							rel="noopener noreferrer"
							class="text-primary underline underline-offset-4"
						>
							Google Privacy Policy
						</a>.
					</li>
					<li>
						<strong class="text-foreground">Google AdMob (Google Mobile Ads SDK):</strong> Used to serve banner
						and app open ads (unless you have purchased the ad-removal upgrade). AdMob may collect your device's
						advertising identifier, IP address, approximate location derived from IP address, device and
						diagnostic information, and ad interaction events for ad delivery, frequency capping, fraud
						prevention, and performance measurement. Learn more:
						<a
							href="https://policies.google.com/privacy"
							target="_blank"
							rel="noopener noreferrer"
							class="text-primary underline underline-offset-4"
						>
							Google Privacy Policy
						</a>
						and
						<a
							href="https://policies.google.com/technologies/ads"
							target="_blank"
							rel="noopener noreferrer"
							class="text-primary underline underline-offset-4"
						>
							How Google uses information in ads
						</a>.
					</li>
					<li>
						<strong class="text-foreground">Google User Messaging Platform (UMP):</strong> Used to collect and
						store your privacy and ad consent choices in regions where required by law (including the EEA, UK,
						Switzerland, and applicable US states).
					</li>
					<li>
						<strong class="text-foreground">Google Play Billing:</strong> Used to process the optional one-time
						<em>Remove Ads</em> purchase. All payment transactions are handled securely by Google Play. We never
						receive or store your credit card or payment account details. Learn more:
						<a
							href="https://payments.google.com/payments/apis-secure/u/0/get_legal_document?ldo=0&ldt=privacynotice"
							target="_blank"
							rel="noopener noreferrer"
							class="text-primary underline underline-offset-4"
						>
							Google Payments Privacy Notice
						</a>.
					</li>
				</ul>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">3. Advertising Choices &amp; Consent Management</h2>
				<p>
					If you are located in the European Economic Area (EEA), the United Kingdom, Switzerland, or an
					applicable US state, you will be presented with a consent or privacy notice powered by Google UMP
					before ads are requested.
				</p>
				<ul class="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
					<li>
						<strong class="text-foreground">Change or Withdraw Consent:</strong> Where required by regulation,
						you can revisit your choices at any time inside the App via
						<strong class="text-foreground">Title Screen → Privacy → Privacy Settings</strong>,
						<strong class="text-foreground">Settings → Privacy → Privacy Settings</strong>, or
						<strong class="text-foreground">Brick Settings → More → Privacy Settings</strong>.
					</li>
					<li>
						<strong class="text-foreground">Reset or Limit Advertising ID:</strong> You can also manage or
						delete your Android Advertising ID in your device's system settings (<em>Settings → Google → Ads</em>
						or <em>Privacy → Ads</em>).
					</li>
					<li>
						<strong class="text-foreground">Remove Ads Purchase:</strong> Purchasing the one-time
						<em>Remove Ads</em> upgrade disables banner and app open ads in the App.
					</li>
				</ul>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">4. Children's Privacy</h2>
				<p class="text-muted-foreground">
					Falling Blocks: Classic Brick is intended for a general audience aged
					<strong class="text-foreground">13 and older</strong> and is not directed to children under 13.
					We do not knowingly collect personal information from children under 13. If you believe a child has
					provided personal data through a third-party service used by the App, please contact us so we can
					help address it.
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">5. Data Retention &amp; Deletion</h2>
				<p class="text-muted-foreground">
					Because we do not store personal data on our own servers, your locally saved game data, settings,
					and replays remain on your device until you clear the App's storage or uninstall the App. Data
					collected by Google AdMob, UMP, Google Play Games Services, or Google Play Billing is retained
					according to Google's policies. You can manage or delete your Play Games leaderboard scores and
					profile data at any time through the <strong class="text-foreground">Google Play Games</strong> app
					or your Google Account settings (<em>Play Games → Settings → Delete Play Games account &amp; data</em>).
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">6. International Data Transfers &amp; Security</h2>
				<p class="text-muted-foreground">
					Third-party services such as Google may process data on servers located outside your country of
					residence. Communications with Google's SDKs are transmitted over encrypted connections (HTTPS/TLS).
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">7. Changes to This Privacy Policy</h2>
				<p class="text-muted-foreground">
					We may update this Privacy Policy from time to time to reflect changes in the App, third-party SDKs,
					or legal requirements. Any updates will be posted on this page with an updated effective date.
				</p>
			</section>

			<Separator />

			<section class="flex flex-col gap-2.5">
				<h2 class="font-display text-lg font-bold text-primary">8. Contact Us</h2>
				<p class="text-muted-foreground">
					If you have any questions or concerns about this Privacy Policy, please contact us at
					<a href={`mailto:${SUPPORT_EMAIL}`} class="text-primary underline underline-offset-4">
						{SUPPORT_EMAIL}
					</a>.
				</p>
			</section>
		</Card.Content>

		<Card.Footer class="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
			<Button href={resolve('/terms')} variant="outline" size="sm">
				Read Terms &amp; Conditions
			</Button>
			<Button href={resolve('/support')} variant="ghost" size="sm">
				Support &amp; FAQ
			</Button>
		</Card.Footer>
	</Card.Root>
</div>
