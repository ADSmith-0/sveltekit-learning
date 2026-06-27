<script lang="ts">
	import { createPopover } from '$lib/attachments.svelte';
	import Popover from './Popover.svelte';
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<div {@attach createPopover(Popover, { message: 'HELLO' })}>
	<button>Click me!</button>
</div>

<div {@attach createPopover(Popover, { message: 'HELLO' })}>
	<button>Click me also!</button>
</div>
