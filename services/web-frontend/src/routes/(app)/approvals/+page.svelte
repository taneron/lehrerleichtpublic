<script lang="ts">
	import { onMount } from "svelte";
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import { getApprovals } from "$lib/api/approvals";
	import type { ApprovalDto } from "$lib/types/approval";
	import type { PagedResult } from "$lib/types/common";
	import ApprovalCard from "$lib/components/ApprovalCard.svelte";
	import Pagination from "$lib/components/Pagination.svelte";
	import FilterBar from "$lib/components/FilterBar.svelte";

	let result = $state<PagedResult<ApprovalDto> | null>(null);
	let loading = $state(true);
	let error = $state("");

	const currentPage = $derived(Number(page.url.searchParams.get("page")) || 1);
	const statusFilter = $derived(page.url.searchParams.get("status") ?? "");
	const priorityFilter = $derived(page.url.searchParams.get("priority") ?? "");

	async function fetchApprovals() {
		loading = true;
		error = "";
		try {
			result = await getApprovals({
				page: currentPage,
				pageSize: 20,
				status: statusFilter || undefined,
				priority: priorityFilter || undefined,
			});
		} catch {
			error = "Genehmigungen konnten nicht geladen werden";
		} finally {
			loading = false;
		}
	}

	onMount(fetchApprovals);

	// Refetch when URL params change
	$effect(() => {
		// Access derived values to create dependency
		currentPage;
		statusFilter;
		priorityFilter;
		fetchApprovals();
	});

	function updateParams(params: Record<string, string>) {
		const url = new URL(page.url);
		for (const [key, value] of Object.entries(params)) {
			if (value) {
				url.searchParams.set(key, value);
			} else {
				url.searchParams.delete(key);
			}
		}
		// Reset to page 1 when filters change
		if (!("page" in params)) {
			url.searchParams.delete("page");
		}
		goto(url.toString(), { replaceState: true, keepFocus: true });
	}

	function handleFilterChange(filters: { status: string; priority: string }) {
		updateParams({ status: filters.status, priority: filters.priority });
	}

	function handlePageChange(newPage: number) {
		updateParams({ page: String(newPage), status: statusFilter, priority: priorityFilter });
	}
</script>

<svelte:head>
	<title>Genehmigungen - LehrerLeicht</title>
</svelte:head>

<div class="space-y-4">
	<h1 class="text-2xl font-bold text-gray-900">Genehmigungen</h1>

	<FilterBar status={statusFilter} priority={priorityFilter} onFilterChange={handleFilterChange} />

	{#if loading}
		<div class="flex justify-center py-12">
			<div class="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
		</div>
	{:else if error}
		<div class="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div>
	{:else if result}
		{#if result.items.length === 0}
			<div class="rounded-lg border border-gray-200 bg-white p-8 text-center">
				<p class="text-sm text-gray-500">Keine Genehmigungen gefunden</p>
			</div>
		{:else}
			<div class="space-y-3">
				{#each result.items as approval (approval.id)}
					<ApprovalCard {approval} />
				{/each}
			</div>
			{#if result.totalCount > result.pageSize}
				<Pagination
					page={result.page}
					pageSize={result.pageSize}
					totalCount={result.totalCount}
					onPageChange={handlePageChange}
				/>
			{/if}
		{/if}
	{/if}
</div>
