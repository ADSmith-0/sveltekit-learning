<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		message: string;
	}
	const { message }: Props = $props();

	onMount(() => {
		return () => {
			console.log('Unmounted!');
		};
	});
</script>

<div>
	<h1>{message}</h1>
	<input type="text" />
</div>
