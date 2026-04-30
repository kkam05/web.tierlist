import type { DragState } from './types';
import { tierListState } from './state.svelte';

function createDragDropState() {
	let drag = $state<DragState>({
		imageId: null,
		sourceTierId: null,
		isDragging: false,
		overTierId: null,
	});

	function onDragStart(imageId: string, sourceTierId: string | null, event: DragEvent) {
		drag = { imageId, sourceTierId, isDragging: true, overTierId: null };
		event.dataTransfer!.effectAllowed = 'move';
		event.dataTransfer!.setData('text/plain', imageId);
	}

	function onDragEnd() {
		drag = { imageId: null, sourceTierId: null, isDragging: false, overTierId: null };
	}

	function onDragOver(tierId: string, event: DragEvent) {
		event.preventDefault();
		event.dataTransfer!.dropEffect = 'move';
		drag.overTierId = tierId;
	}

	function onDragLeave(tierId: string, event: DragEvent) {
		const related = event.relatedTarget as HTMLElement | null;
		const current = event.currentTarget as HTMLElement;
		if (!related || !current.contains(related)) {
			if (drag.overTierId === tierId) drag.overTierId = null;
		}
	}

	function onDropToTier(tierId: string, event: DragEvent) {
		event.preventDefault();
		drag.overTierId = null;
		if (!drag.imageId) return;
		if (drag.sourceTierId === tierId) return;
		tierListState.moveImageToTier(drag.imageId, drag.sourceTierId, tierId);
	}

	function onDragOverPool(event: DragEvent) {
		event.preventDefault();
		event.dataTransfer!.dropEffect = 'move';
		drag.overTierId = '__pool__';
	}

	function onDragLeavePool(event: DragEvent) {
		const related = event.relatedTarget as HTMLElement | null;
		const current = event.currentTarget as HTMLElement;
		if (!related || !current.contains(related)) {
			if (drag.overTierId === '__pool__') drag.overTierId = null;
		}
	}

	function onDropToPool(event: DragEvent) {
		event.preventDefault();
		drag.overTierId = null;
		if (!drag.imageId || drag.sourceTierId === null) return;
		tierListState.moveImageToPool(drag.imageId, drag.sourceTierId);
	}

	return {
		get isDragging() { return drag.isDragging; },
		get overTierId() { return drag.overTierId; },
		get sourceTierId() { return drag.sourceTierId; },
		get activeImageId() { return drag.imageId; },
		onDragStart,
		onDragEnd,
		onDragOver,
		onDragLeave,
		onDropToTier,
		onDragOverPool,
		onDragLeavePool,
		onDropToPool,
	};
}

export const dragDrop = createDragDropState();
