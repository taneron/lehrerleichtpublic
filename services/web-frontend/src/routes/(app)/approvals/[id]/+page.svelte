<script lang="ts">
	import { onMount } from "svelte";
	import { page } from "$app/state";
	import { goto } from "$app/navigation";
	import { getApproval, markAsRead } from "$lib/api/approvals";
	import type { ApprovalDetailDto } from "$lib/types/approval";
	import { ApprovalStatus, ActionHistoryType } from "$lib/types/common";
	import StatusBadge from "$lib/components/StatusBadge.svelte";
	import PriorityBadge from "$lib/components/PriorityBadge.svelte";
	import ApprovalActions from "$lib/components/ApprovalActions.svelte";

	let approval = $state<ApprovalDetailDto | null>(null);
	let loading = $state(true);
	let error = $state("");

	const id = $derived(page.params.id as string);

	function formatDate(iso: string): string {
		return new Date(iso).toLocaleString("de-DE", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	}

	async function fetchApproval() {
		loading = true;
		try {
			approval = await getApproval(id);
			if (approval && !approval.isRead && approval.status === ApprovalStatus.Pending) {
				markAsRead(id).catch(() => {});
			}
		} catch {
			error = "Genehmigung konnte nicht geladen werden";
		} finally {
			loading = false;
		}
	}

	onMount(fetchApproval);

	function handleActionComplete() {
		fetchApproval();
	}

	const historyTypeLabels: Record<string, string> = {
		[ActionHistoryType.Created]: "Erstellt",
		[ActionHistoryType.Viewed]: "Angesehen",
		[ActionHistoryType.Approved]: "Genehmigt",
		[ActionHistoryType.Rejected]: "Abgelehnt",
		[ActionHistoryType.Expired]: "Abgelaufen",
		[ActionHistoryType.Cancelled]: "Abgebrochen",
		[ActionHistoryType.NotificationSent]: "Benachrichtigung gesendet",
		[ActionHistoryType.ExecutionStarted]: "Ausführung gestartet",
		[ActionHistoryType.ExecutionCompleted]: "Ausführung abgeschlossen",
		[ActionHistoryType.ExecutionFailed]: "Ausführung fehlgeschlagen",
		[ActionHistoryType.Modified]: "Geändert",
	};
</script>

<svelte:head>
	<title>{approval?.action.title ?? "Genehmigung"} - LehrerLeicht</title>
</svelte:head>

{#if loading}
	<div class="flex justify-center py-12">
		<div class="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
	</div>
{:else if error}
	<div class="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div>
{:else if approval}
	<div class="space-y-6">
		<!-- Back link -->
		<a href="/approvals" class="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-500">
			&larr; Zurück zur Liste
		</a>

		<!-- Header -->
		<div class="rounded-lg bg-white p-6 shadow-sm">
			<div class="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 class="text-xl font-bold text-gray-900">{approval.action.title}</h1>
					<p class="mt-1 text-sm text-gray-600">{approval.action.description}</p>
				</div>
				<div class="flex gap-2">
					<StatusBadge status={approval.status} />
					<PriorityBadge priority={approval.action.priority} />
				</div>
			</div>

			<!-- Details grid -->
			<div class="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3 lg:grid-cols-4">
				{#if approval.action.studentName}
					<div>
						<span class="font-medium text-gray-500">Schüler</span>
						<p class="text-gray-900">{approval.action.studentName}</p>
					</div>
				{/if}
				{#if approval.action.className}
					<div>
						<span class="font-medium text-gray-500">Klasse</span>
						<p class="text-gray-900">{approval.action.className}</p>
					</div>
				{/if}
				{#if approval.action.parentName}
					<div>
						<span class="font-medium text-gray-500">Elternteil</span>
						<p class="text-gray-900">{approval.action.parentName}</p>
					</div>
				{/if}
				<div>
					<span class="font-medium text-gray-500">Quelle</span>
					<p class="text-gray-900">{approval.action.source}</p>
				</div>
				<div>
					<span class="font-medium text-gray-500">Zielsystem</span>
					<p class="text-gray-900">{approval.action.targetSystem}</p>
				</div>
				<div>
					<span class="font-medium text-gray-500">Aktionstyp</span>
					<p class="text-gray-900">{approval.action.type}</p>
				</div>
				<div>
					<span class="font-medium text-gray-500">Erstellt</span>
					<p class="text-gray-900">{formatDate(approval.createdAt)}</p>
				</div>
				<div>
					<span class="font-medium text-gray-500">Läuft ab</span>
					<p class="text-gray-900">{formatDate(approval.expiresAt)}</p>
				</div>
				{#if approval.action.confidenceScore}
					<div>
						<span class="font-medium text-gray-500">KI-Konfidenz</span>
						<p class="text-gray-900">{Math.round(approval.action.confidenceScore * 100)}%</p>
					</div>
				{/if}
			</div>

			{#if approval.action.originalMessagePreview}
				<div class="mt-4">
					<span class="text-sm font-medium text-gray-500">Originalnachricht</span>
					<div class="mt-1 rounded-md bg-gray-50 p-3 text-sm text-gray-700">
						{approval.action.originalMessagePreview}
					</div>
				</div>
			{/if}

			{#if approval.action.aiReasoning}
				<div class="mt-4">
					<span class="text-sm font-medium text-gray-500">KI-Begründung</span>
					<div class="mt-1 rounded-md bg-blue-50 p-3 text-sm text-blue-800">
						{approval.action.aiReasoning}
					</div>
				</div>
			{/if}

			{#if approval.rejectionReason}
				<div class="mt-4">
					<span class="text-sm font-medium text-gray-500">Ablehnungsgrund</span>
					<div class="mt-1 rounded-md bg-red-50 p-3 text-sm text-red-700">
						{approval.rejectionReason}
					</div>
				</div>
			{/if}
		</div>

		<!-- Actions -->
		{#if approval.status === ApprovalStatus.Pending}
			<div class="rounded-lg bg-white p-6 shadow-sm">
				<h2 class="mb-4 text-lg font-semibold text-gray-900">Aktionen</h2>
				<ApprovalActions {approval} onActionComplete={handleActionComplete} />
			</div>
		{/if}

		<!-- History timeline -->
		{#if approval.history.length > 0}
			<div class="rounded-lg bg-white p-6 shadow-sm">
				<h2 class="mb-4 text-lg font-semibold text-gray-900">Verlauf</h2>
				<div class="space-y-3">
					{#each approval.history.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) as entry (entry.id)}
						<div class="flex gap-3 border-l-2 border-gray-200 pl-4">
							<div class="flex-1">
								<p class="text-sm font-medium text-gray-900">
									{historyTypeLabels[entry.actionType] ?? entry.actionType}
								</p>
								<p class="text-sm text-gray-500">{entry.description}</p>
								<p class="text-xs text-gray-400">{formatDate(entry.timestamp)}</p>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</div>
{/if}
