import type { TierImage } from './types';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export function isValidImageFile(file: File): boolean {
	return ACCEPTED_TYPES.includes(file.type) && file.size <= MAX_FILE_SIZE;
}

export function fileToDataUrl(file: File): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = reject;
		reader.readAsDataURL(file);
	});
}

export async function filesToImages(files: FileList | File[]): Promise<TierImage[]> {
	const valid = Array.from(files).filter(isValidImageFile);
	return Promise.all(
		valid.map(async (file) => ({
			id: crypto.randomUUID(),
			name: file.name,
			dataUrl: await fileToDataUrl(file),
		}))
	);
}

export function generateId(): string {
	return crypto.randomUUID();
}
