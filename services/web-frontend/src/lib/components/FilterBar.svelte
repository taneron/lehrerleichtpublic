<script lang="ts">
	import { ApprovalStatus, Priority } from "$lib/types/common";

	interface Props {
		status: string;
		priority: string;
		onFilterChange: (filters: { status: string; priority: string }) => void;
	}

	let { status, priority, onFilterChange }: Props = $props();

	function handleStatusChange(e: Event) {
		const value = (e.target as HTMLSelectElement).value;
		onFilterChange({ status: value, priority });
	}

	function handlePriorityChange(e: Event) {
		const value = (e.target as HTMLSelectElement).value;
		onFilterChange({ status, priority: value });
	}
</script>

<div class="flex flex-wrap gap-4">
	<div>
		<label for="status-filter" class="block text-sm font-medium text-gray-700">Status</label>
		<select
			id="status-filter"
			value={status}
			onchange={handleStatusChange}
			class="mt-1 block rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
		>
			<option value="">Alle</option>
			{#each Object.values(ApprovalStatus) as s}
				<option value={s}>{s}</option>
			{/each}
		</select>
	</div>
	<div>
		<label for="priority-filter" class="block text-sm font-medium text-gray-700">Priorität</label>
		<select
			id="priority-filter"
			value={priority}
			onchange={handlePriorityChange}
			class="mt-1 block rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
		>
			<option value="">Alle</option>
			{#each Object.values(Priority) as p}
				<option value={p}>{p}</option>
			{/each}
		</select>
	</div>
</div>
