import type { Tier, TierImage } from './types';
import { generateId } from './utils';

const DEFAULT_TIERS: Omit<Tier, 'images'>[] = [
	{ id: 's', label: 'S', color: 'bg-tier-s' },
	{ id: 'a', label: 'A', color: 'bg-tier-a' },
	{ id: 'b', label: 'B', color: 'bg-tier-b' },
	{ id: 'c', label: 'C', color: 'bg-tier-c' },
	{ id: 'd', label: 'D', color: 'bg-tier-d' },
	{ id: 'f', label: 'F', color: 'bg-tier-f' },
];

function createTierListState() {
	let tiers = $state<Tier[]>(DEFAULT_TIERS.map((t) => ({ ...t, images: [] })));
	let pool = $state<TierImage[]>([]);

	function addImagesToPool(images: TierImage[]) {
		pool = [...pool, ...images];
	}

	function removeFromPool(imageId: string) {
		pool = pool.filter((img) => img.id !== imageId);
	}

	function moveImageToTier(imageId: string, sourceTierId: string | null, targetTierId: string) {
		let image: TierImage | undefined;

		if (sourceTierId === null) {
			image = pool.find((img) => img.id === imageId);
			if (!image) return;
			pool = pool.filter((img) => img.id !== imageId);
		} else {
			const sourceTier = tiers.find((t) => t.id === sourceTierId);
			image = sourceTier?.images.find((img) => img.id === imageId);
			if (!image) return;
			tiers = tiers.map((t) =>
				t.id === sourceTierId ? { ...t, images: t.images.filter((img) => img.id !== imageId) } : t
			);
		}

		tiers = tiers.map((t) =>
			t.id === targetTierId ? { ...t, images: [...t.images, image!] } : t
		);
	}

	function moveImageToPool(imageId: string, sourceTierId: string) {
		const sourceTier = tiers.find((t) => t.id === sourceTierId);
		const image = sourceTier?.images.find((img) => img.id === imageId);
		if (!image) return;
		tiers = tiers.map((t) =>
			t.id === sourceTierId ? { ...t, images: t.images.filter((img) => img.id !== imageId) } : t
		);
		pool = [...pool, image];
	}

	function removeImage(imageId: string) {
		pool = pool.filter((img) => img.id !== imageId);
		tiers = tiers.map((t) => ({ ...t, images: t.images.filter((img) => img.id !== imageId) }));
	}

	function addTier() {
		tiers = [
			...tiers,
			{ id: generateId(), label: String.fromCharCode(65 + tiers.length), color: 'bg-tier-default', images: [] },
		];
	}

	function removeTier(tierId: string) {
		const tier = tiers.find((t) => t.id === tierId);
		if (!tier) return;
		pool = [...pool, ...tier.images];
		tiers = tiers.filter((t) => t.id !== tierId);
	}

	function updateTierLabel(tierId: string, label: string) {
		tiers = tiers.map((t) => (t.id === tierId ? { ...t, label } : t));
	}

	function clearAll() {
		pool = [];
		tiers = DEFAULT_TIERS.map((t) => ({ ...t, images: [] }));
	}

	return {
		get tiers() { return tiers; },
		get pool() { return pool; },
		addImagesToPool,
		removeFromPool,
		moveImageToTier,
		moveImageToPool,
		removeImage,
		addTier,
		removeTier,
		updateTierLabel,
		clearAll,
	};
}

export const tierListState = createTierListState();
