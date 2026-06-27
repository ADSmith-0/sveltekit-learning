<script lang="ts">
	import { addListener, createPopover } from '$lib/attachments.svelte';
	import Component from './Component.svelte';
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<div {@attach addListener(() => console.log('hello'))}>
	<button>Click me!</button>
</div>

<div {@attach createPopover(Component, { message: 'HELLO' })}>
	<button>Click me also!</button>
</div>
