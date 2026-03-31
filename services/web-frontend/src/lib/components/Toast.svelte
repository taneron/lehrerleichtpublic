<script lang="ts">
	import { toast } from "$lib/stores/toast.svelte";

	const typeClasses: Record<string, string> = {
		success: "bg-green-600",
		error: "bg-red-600",
		info: "bg-blue-600",
		warning: "bg-amber-500",
	};
</script>

{#if toast.toasts.length > 0}
	<div class="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
		{#each toast.toasts as t (t.id)}
			<div
				class="flex items-center gap-2 rounded-lg px-4 py-3 text-sm text-white shadow-lg {typeClasses[t.type]}"
			>
				<span class="flex-1">{t.message}</span>
				<button
					onclick={() => toast.remove(t.id)}
					class="ml-2 text-white/80 hover:text-white"
				>
					&times;
				</button>
			</div>
		{/each}
	</div>
{/if}
