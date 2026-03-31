<script lang="ts">
	import { onMount } from "svelte";
	import { getStats, getApprovals } from "$lib/api/approvals";
	import type { ApprovalStatsDto, ApprovalDto } from "$lib/types/approval";
	import StatsGrid from "$lib/components/StatsGrid.svelte";
	import ApprovalCard from "$lib/components/ApprovalCard.svelte";

	let stats = $state<ApprovalStatsDto | null>(null);
	let recentApprovals = $state<ApprovalDto[]>([]);
	let loading = $state(true);
	let error = $state("");

	onMount(async () => {
		try {
			const [statsData, approvalsData] = await Promise.all([
				getStats(),
				getApprovals({ page: 1, pageSize: 5, status: "Pending" }),
			]);
			stats = statsData;
			recentApprovals = approvalsData.items;
		} catch (err) {
			error = "Daten konnten nicht geladen werden";
		} finally {
			loading = false;
		}
	});
</script>

<svelte:head>
	<title>Dashboard - LehrerLeicht</title>
</svelte:head>

{#if loading}
	<div class="flex justify-center py-12">
		<div class="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
	</div>
{:else if error}
	<div class="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div>
{:else}
	<div class="space-y-6">
		<h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>

		{#if stats}
			<StatsGrid {stats} />
		{/if}

		<div>
			<div class="flex items-center justify-between">
				<h2 class="text-lg font-semibold text-gray-900">Ausstehende Genehmigungen</h2>
				<a href="/approvals" class="text-sm font-medium text-indigo-600 hover:text-indigo-500">
					Alle anzeigen
				</a>
			</div>

			{#if recentApprovals.length === 0}
				<div class="mt-4 rounded-lg border border-gray-200 bg-white p-8 text-center">
					<p class="text-sm text-gray-500">Keine ausstehenden Genehmigungen</p>
				</div>
			{:else}
				<div class="mt-4 space-y-3">
					{#each recentApprovals as approval (approval.id)}
						<ApprovalCard {approval} />
					{/each}
				</div>
			{/if}
		</div>
	</div>
{/if}
