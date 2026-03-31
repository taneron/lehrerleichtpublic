<script lang="ts">
	import { onMount } from "svelte";
	import { getHistory } from "$lib/api/actions";
	import type { ActionHistoryDto } from "$lib/types/action";
	import type { PagedResult } from "$lib/types/common";
	import { ActionHistoryType } from "$lib/types/common";
	import Pagination from "$lib/components/Pagination.svelte";

	let result = $state<PagedResult<ActionHistoryDto> | null>(null);
	let currentPage = $state(1);
	let loading = $state(true);
	let error = $state("");

	const historyTypeLabels: Record<string, string> = {
		[ActionHistoryType.Created]: "Erstellt",
		[ActionHistoryType.Viewed]: "Angesehen",
		[ActionHistoryType.Approved]: "Genehmigt",
		[ActionHistoryType.Rejected]: "Abgelehnt",
		[ActionHistoryType.Expired]: "Abgelaufen",
		[ActionHistoryType.Cancelled]: "Abgebrochen",
		[ActionHistoryType.NotificationSent]: "Benachrichtigung",
		[ActionHistoryType.ExecutionStarted]: "Ausführung gestartet",
		[ActionHistoryType.ExecutionCompleted]: "Ausführung abgeschlossen",
		[ActionHistoryType.ExecutionFailed]: "Ausführung fehlgeschlagen",
		[ActionHistoryType.Modified]: "Geändert",
	};

	const historyTypeColors: Record<string, string> = {
		[ActionHistoryType.Approved]: "text-green-700 bg-green-50",
		[ActionHistoryType.Rejected]: "text-red-700 bg-red-50",
		[ActionHistoryType.Expired]: "text-gray-700 bg-gray-50",
		[ActionHistoryType.ExecutionCompleted]: "text-green-700 bg-green-50",
		[ActionHistoryType.ExecutionFailed]: "text-red-700 bg-red-50",
	};

	function formatDate(iso: string): string {
		return new Date(iso).toLocaleString("de-DE", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	}

	async function fetchHistory() {
		loading = true;
		error = "";
		try {
			result = await getHistory(currentPage, 20);
		} catch {
			error = "Verlauf konnte nicht geladen werden";
		} finally {
			loading = false;
		}
	}

	onMount(fetchHistory);

	function handlePageChange(newPage: number) {
		currentPage = newPage;
		fetchHistory();
	}
</script>

<svelte:head>
	<title>Verlauf - LehrerLeicht</title>
</svelte:head>

<div class="space-y-4">
	<h1 class="text-2xl font-bold text-gray-900">Aktionsverlauf</h1>

	{#if loading}
		<div class="flex justify-center py-12">
			<div class="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
		</div>
	{:else if error}
		<div class="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div>
	{:else if result}
		{#if result.items.length === 0}
			<div class="rounded-lg border border-gray-200 bg-white p-8 text-center">
				<p class="text-sm text-gray-500">Kein Verlauf vorhanden</p>
			</div>
		{:else}
			<div class="overflow-hidden rounded-lg bg-white shadow">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">Typ</th>
							<th class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">Beschreibung</th>
							<th class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">Zeitpunkt</th>
							<th class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">Aktion</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-gray-200 bg-white">
						{#each result.items as entry (entry.id)}
							<tr class="hover:bg-gray-50">
								<td class="whitespace-nowrap px-6 py-4">
									<span class="inline-flex rounded-full px-2 py-0.5 text-xs font-medium {historyTypeColors[entry.actionType] ?? 'text-gray-700 bg-gray-50'}">
										{historyTypeLabels[entry.actionType] ?? entry.actionType}
									</span>
								</td>
								<td class="px-6 py-4 text-sm text-gray-700">{entry.description}</td>
								<td class="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{formatDate(entry.timestamp)}</td>
								<td class="whitespace-nowrap px-6 py-4 text-sm">
									<a href="/approvals/{entry.approvalId}" class="text-indigo-600 hover:text-indigo-500">
										Details
									</a>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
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
