<script lang="ts">
	import type { TierImage } from '$lib/client/types';
	import { dragDrop } from '$lib/client/dragdrop.svelte';

	interface Props {
		image: TierImage;
		tierId: string | null;
		onRemove?: (id: string) => void;
	}

	let { image, tierId, onRemove }: Props = $props();

	let isActive = $derived(dragDrop.activeImageId === image.id && dragDrop.isDragging);
</script>

<div
	role="img"
	aria-label={image.name}
	class="group relative cursor-grab select-none active:cursor-grabbing {isActive ? 'opacity-40' : ''}"
	draggable="true"
	ondragstart={(e) => dragDrop.onDragStart(image.id, tierId, e)}
	ondragend={() => dragDrop.onDragEnd()}
	title={image.name}
>
	<img
		src={image.dataUrl}
		alt={image.name}
		class="h-image-tile w-image-tile rounded object-cover ring-1 ring-border-input"
		draggable="false"
	/>
	{#if onRemove}
		<button
			class="absolute -right-1.5 -top-1.5 hidden h-5 w-5 items-center justify-center rounded-full bg-overlay-dark text-xs leading-none text-text-primary hover:bg-danger-vivid group-hover:flex"
			onclick={() => onRemove?.(image.id)}
			title="Remove"
		>
			×
		</button>
	{/if}
</div>
