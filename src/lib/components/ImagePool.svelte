<script lang="ts">
	import { dragDrop } from '$lib/client/dragdrop.svelte';
	import { tierListState } from '$lib/client/state.svelte';
	import DraggableImage from './DraggableImage.svelte';

	let isOver = $derived(dragDrop.overTierId === '__pool__' && dragDrop.isDragging);
</script>

<div
	role="region"
	aria-label="Image pool drop zone"
	class="min-h-pool w-full rounded-lg border-2 transition-colors {isOver
		? 'border-border-hover bg-overlay-subtle'
		: 'border-border bg-surface-card'}"
	ondragover={(e) => dragDrop.onDragOverPool(e)}
	ondragleave={(e) => dragDrop.onDragLeavePool(e)}
	ondrop={(e) => dragDrop.onDropToPool(e)}
>
	{#if tierListState.pool.length === 0}
		<p class="flex h-24 items-center justify-center text-sm text-text-faint">
			{isOver ? 'Release to return here' : 'Upload images below — they appear here'}
		</p>
	{:else}
		<div class="flex flex-wrap gap-2 p-3">
			{#each tierListState.pool as image (image.id)}
				<DraggableImage
					{image}
					tierId={null}
					onRemove={(id) => tierListState.removeImage(id)}
				/>
			{/each}
			{#if isOver}
				<div class="h-image-tile w-image-tile rounded border-2 border-dashed border-border-hover bg-overlay-subtle"></div>
			{/if}
		</div>
	{/if}
</div>
