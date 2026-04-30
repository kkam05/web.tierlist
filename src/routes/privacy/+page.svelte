<script>
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Privacy Policy – Tier List</title>
	<meta name="description" content="Privacy policy for the Tier List builder" />
</svelte:head>

<main class="min-h-screen flex justify-center items-start px-4 py-12">
	<div class="bg-surface-card border border-border rounded-xl p-10 w-full max-w-170">
		<a
			href={resolve('/')}
			class="inline-block mb-7 text-sm text-accent no-underline transition-opacity duration-150 hover:opacity-75"
		>
			← Back to Tier List
		</a>

		<h1 class="m-0 mb-1 text-[1.75rem] font-bold text-text-primary">Privacy Policy</h1>
		<p class="mt-0 mb-8 text-sm text-text-muted">Last updated: April 30, 2026</p>

		<section class="mb-7">
			<h2 class="m-0 mb-2 text-base font-semibold text-text-primary">Overview</h2>
			<p class="m-0 text-[0.9375rem] leading-relaxed text-text-sub">
				Tier List is a client-side drag-and-drop tier list builder. This page explains what data
				is collected and how it is used.
			</p>
		</section>

		<section class="mb-7">
			<h2 class="m-0 mb-2 text-base font-semibold text-text-primary">Data We Don't Collect</h2>
			<p class="m-0 text-[0.9375rem] leading-relaxed text-text-sub">
				We do not collect, store, or transmit any personal information. All tier list data and
				images you upload remain entirely in your browser and are never sent to a server.
			</p>
		</section>

		<section class="mb-7">
			<h2 class="m-0 mb-2 text-base font-semibold text-text-primary">Images</h2>
			<p class="m-0 text-[0.9375rem] leading-relaxed text-text-sub">
				Images you upload are processed locally in your browser. They are not uploaded to any
				server or shared with third parties.
			</p>
		</section>

		<section class="mb-7">
			<h2 class="m-0 mb-2 text-base font-semibold text-text-primary">Cookies &amp; Storage</h2>
			<p class="m-0 text-[0.9375rem] leading-relaxed text-text-sub">
				We do not use cookies or any persistent storage. Closing or refreshing the page will
				clear all tier list data.
			</p>
		</section>

		<section class="mb-7">
			<h2 class="m-0 mb-2 text-base font-semibold text-text-primary">Third-Party Services</h2>
			<p class="m-0 text-[0.9375rem] leading-relaxed text-text-sub">
				This site may be served via Cloudflare, which may log standard HTTP request metadata
				(IP address, browser type) as part of normal CDN operation. Refer to
				<a
					href="https://www.cloudflare.com/privacypolicy/"
					target="_blank"
					rel="noopener noreferrer"
					class="text-accent underline underline-offset-2 hover:opacity-80"
				>
					Cloudflare's Privacy Policy
				</a>
				for details.
			</p>
		</section>

		<section class="mb-7">
			<h2 class="m-0 mb-2 text-base font-semibold text-text-primary">Contact</h2>
			<p class="m-0 text-[0.9375rem] leading-relaxed text-text-sub">
				If you have any questions about this policy, you can reach me at
				<a
					href="mailto:kacpkaminski75@gmail.com"
					class="text-accent underline underline-offset-2 hover:opacity-80"
				>
					kacpkaminski75@gmail.com
				</a>.
			</p>
		</section>
	</div>
</main>
