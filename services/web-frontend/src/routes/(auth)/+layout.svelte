<script lang="ts">
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
	<div class="w-full max-w-md">
		<div class="mb-8 text-center">
			<h1 class="text-3xl font-bold text-indigo-600">LehrerLeicht</h1>
			<p class="mt-2 text-sm text-gray-600">Genehmigungsmanagement für Lehrer</p>
		</div>
		{@render children()}
	</div>
</div>
