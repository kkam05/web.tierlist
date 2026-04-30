<script lang="ts">
	import { tierListState } from '$lib/client/state.svelte';
	import { filesToImages, isValidImageFile } from '$lib/client/utils';

	let dragOver = $state(false);
	let loading = $state(false);
	let error = $state('');
	let inputEl: HTMLInputElement;

	async function handleFiles(files: FileList | File[]) {
		const arr = Array.from(files);
		if (arr.length === 0) return;

		const invalid = arr.filter((f) => !isValidImageFile(f));
		if (invalid.length > 0) {
			error = `${invalid.length} file(s) skipped — only images up to 10 MB are accepted.`;
		} else {
			error = '';
		}

		loading = true;
		try {
			const images = await filesToImages(arr);
			if (images.length > 0) tierListState.addImagesToPool(images);
		} finally {
			loading = false;
		}
	}

	function onInputChange(e: Event) {
		const input = e.currentTarget as HTMLInputElement;
		if (input.files) handleFiles(input.files);
		input.value = '';
	}

	function onDrop(e: DragEvent) {
		e.preventDefault();
		dragOver = false;
		if (e.dataTransfer?.files) handleFiles(e.dataTransfer.files);
	}

	function onDragOver(e: DragEvent) {
		e.preventDefault();
		dragOver = true;
	}

	function onDragLeave() {
		dragOver = false;
	}
</script>

<div
	class="relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-8 transition-colors {dragOver
		? 'border-accent bg-accent-bg'
		: 'border-border-input hover:border-border-hover'}"
	ondragover={onDragOver}
	ondragleave={onDragLeave}
	ondrop={onDrop}
	onclick={() => inputEl.click()}
	role="button"
	tabindex="0"
	onkeydown={(e) => e.key === 'Enter' && inputEl.click()}
>
	{#if loading}
		<div class="h-8 w-8 animate-spin rounded-full border-2 border-border-input border-t-accent"></div>
		<p class="text-sm text-text-sub">Processing images…</p>
	{:else}
		<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-text-faint" fill="none" viewBox="0 0 24 24" stroke="currentColor">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
		</svg>
		<p class="text-sm font-medium text-text-sub">
			{dragOver ? 'Drop images here' : 'Click or drag & drop images'}
		</p>
		<p class="text-xs text-text-faint">JPEG, PNG, GIF, WebP, SVG · up to 10 MB each</p>
	{/if}

	<input
		bind:this={inputEl}
		type="file"
		accept="image/*"
		multiple
		class="hidden"
		onchange={onInputChange}
	/>
</div>

{#if error}
	<p class="mt-2 text-xs text-amber-400">{error}</p>
{/if}
