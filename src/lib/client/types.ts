export interface TierImage {
	id: string;
	name: string;
	dataUrl: string;
}

export interface Tier {
	id: string;
	label: string;
	color: string;
	images: TierImage[];
}

export interface DragState {
	imageId: string | null;
	sourceTierId: string | null; // null = upload pool
	isDragging: boolean;
	overTierId: string | null;
}
