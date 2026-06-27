<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		message: string;
	}
	const { message }: Props = $props();

	let inputRef: HTMLInputElement | undefined;

	onMount(() => {
		const timeout = setTimeout(() => {
			inputRef?.focus();
		}, 100);

		return () => {
			clearTimeout(timeout);
		}
	});
</script>

<div>
	<h1>{message}</h1>
	<input bind:this={inputRef} type="text" />
</div>

<style>
	div {
		display: flex;
		flex-direction: column;
		border: 2px solid red;
	}
</style>
