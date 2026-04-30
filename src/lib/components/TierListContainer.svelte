<script lang="ts">
	import { tierListState } from '$lib/client/state.svelte';
	import TierRow from './TierRow.svelte';
	import ImagePool from './ImagePool.svelte';
	import ImageUpload from './ImageUpload.svelte';

	import { resolve } from '$app/paths';

	const currentYear = new Date().getFullYear();
</script>

<div class="flex min-h-screen flex-col bg-surface text-text-primary">
	<!-- Header -->
	<header class="border-b border-border px-6 py-4">
		<div class="mx-auto flex max-w-5xl items-center justify-between">
			<h1 class="text-xl font-bold tracking-tight">Tier List</h1>
			<div class="flex gap-2">
				<button
					class="rounded-md bg-overlay-light px-3 py-1.5 text-sm transition-colors hover:bg-overlay-medium"
					onclick={() => tierListState.addTier()}
				>
					+ Add Tier
				</button>
				<button
					class="rounded-md bg-overlay-subtle px-3 py-1.5 text-sm text-text-muted transition-colors hover:bg-danger-bg hover:text-danger"
					onclick={() => tierListState.clearAll()}
				>
					Clear All
				</button>
			</div>
		</div>
	</header>

	<main class="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
		<!-- Tier rows -->
		<section class="overflow-hidden rounded-lg border border-border">
			{#each tierListState.tiers as tier (tier.id)}
				<TierRow
					{tier}
					onRemoveTier={(id) => tierListState.removeTier(id)}
				/>
			{/each}

			{#if tierListState.tiers.length === 0}
				<div class="flex h-32 items-center justify-center text-sm text-text-faint">
					No tiers — click "Add Tier" to start
				</div>
			{/if}
		</section>

		<!-- Image pool -->
		<section class="mt-6">
			<h2 class="mb-2 text-sm font-semibold uppercase tracking-widest text-text-dim">
				Image Pool
			</h2>
			<ImagePool />
		</section>

		<!-- Upload area -->
		<section class="mt-4">
			<ImageUpload />
		</section>
	</main>
</div>

<footer class="flex flex-col gap-2 p-4 md:p-8 px-8 md:px-16 bg-surface text-text-primary text-sm">
	<div class="mx-auto flex flex-col items-center justify-between gap-4 md:flex-row">
		<span>© {currentYear} Kacper Kaminski</span>
		<div class="flex flex-wrap items-center justify-center gap-4 text-text-dim">
			<a href={resolve("/privacy")} class="hover:text-text-primary">Privacy Policy</a>
			<a href="https://github.com/kkam05/web.tierlist" target="_blank" rel="noreferrer" class="hover:text-text-primary">GitHub</a>
		</div>
	</div>
</footer>
