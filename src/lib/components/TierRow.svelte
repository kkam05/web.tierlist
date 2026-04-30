<script lang="ts">
	import type { Tier } from '$lib/client/types';
	import { dragDrop } from '$lib/client/dragdrop.svelte';
	import { tierListState } from '$lib/client/state.svelte';
	import DraggableImage from './DraggableImage.svelte';

	interface Props {
		tier: Tier;
		onRemoveTier: (id: string) => void;
	}

	let { tier, onRemoveTier }: Props = $props();

	let isOver = $derived(dragDrop.overTierId === tier.id && dragDrop.isDragging);
	let editing = $state(false);
	let labelInput = $state('');
	let inputEl = $state<HTMLInputElement | null>(null);

	$effect(() => {
		if (editing) inputEl?.focus();
	});

	function startEdit() {
		labelInput = tier.label;
		editing = true;
	}

	function commitLabel() {
		const trimmed = labelInput.trim();
		tierListState.updateTierLabel(tier.id, trimmed || tier.label);
		editing = false;
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') commitLabel();
		if (e.key === 'Escape') editing = false;
	}
</script>

<div class="flex min-h-tier-row w-full border-b border-border last:border-b-0">
	<!-- Label cell -->
	<div class="flex w-tier-label shrink-0 items-center justify-center {tier.color} border-r border-border">
		{#if editing}
			<input
				bind:this={inputEl}
				class="w-14 bg-transparent text-center text-lg font-bold text-tier-text outline-none"
				bind:value={labelInput}
				onblur={commitLabel}
				onkeydown={onKeydown}
				maxlength={4}
			/>
		{:else}
			<button
				class="w-full py-2 text-center text-lg font-bold text-tier-text hover:underline"
				onclick={startEdit}
				title="Click to rename"
			>
				{tier.label}
			</button>
		{/if}
	</div>

	<!-- Drop zone -->
	<div
		role="region"
		aria-label="Tier {tier.label} drop zone"
		class="relative flex min-h-tier-row flex-1 flex-wrap items-start gap-2 p-2 transition-colors {isOver
			? 'bg-overlay-light'
			: 'bg-surface-card'}"
		ondragover={(e) => dragDrop.onDragOver(tier.id, e)}
		ondragleave={(e) => dragDrop.onDragLeave(tier.id, e)}
		ondrop={(e) => dragDrop.onDropToTier(tier.id, e)}
	>
		{#if tier.images.length === 0 && !isOver}
			<span class="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-text-ghost">
				Drop here
			</span>
		{/if}
		{#each tier.images as image (image.id)}
			<DraggableImage
				{image}
				tierId={tier.id}
				onRemove={(id) => tierListState.removeImage(id)}
			/>
		{/each}
		{#if isOver}
			<div class="h-image-tile w-image-tile rounded border-2 border-dashed border-border-hover bg-overlay-subtle"></div>
		{/if}
	</div>

	<!-- Row actions -->
	<div class="flex shrink-0 flex-col items-center justify-center gap-1 border-l border-border px-2">
		<button
			class="rounded p-1 text-text-faint transition-colors hover:text-danger"
			onclick={() => onRemoveTier(tier.id)}
			title="Remove tier"
		>
			<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
				<path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
			</svg>
		</button>
	</div>
</div>
