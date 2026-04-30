<script lang="ts">
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>Tier List</title>
	<meta name="description" content="Drag-and-drop tier list builder" />
</svelte:head>

{@render children()}
