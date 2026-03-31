<script lang="ts">
	interface Props {
		page: number;
		pageSize: number;
		totalCount: number;
		onPageChange: (page: number) => void;
	}

	let { page, pageSize, totalCount, onPageChange }: Props = $props();

	const totalPages = $derived(Math.max(1, Math.ceil(totalCount / pageSize)));
	const canPrev = $derived(page > 1);
	const canNext = $derived(page < totalPages);
</script>

<div class="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
	<div class="text-sm text-gray-700">
		Zeige <span class="font-medium">{(page - 1) * pageSize + 1}</span> bis
		<span class="font-medium">{Math.min(page * pageSize, totalCount)}</span> von
		<span class="font-medium">{totalCount}</span>
	</div>
	<div class="flex gap-2">
		<button
			disabled={!canPrev}
			onclick={() => onPageChange(page - 1)}
			class="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
		>
			Zurück
		</button>
		<span class="flex items-center px-2 text-sm text-gray-600">
			{page} / {totalPages}
		</span>
		<button
			disabled={!canNext}
			onclick={() => onPageChange(page + 1)}
			class="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
		>
			Weiter
		</button>
	</div>
</div>
