<script lang="ts">
	import type { ApprovalDto } from "$lib/types/approval";
	import StatusBadge from "./StatusBadge.svelte";
	import PriorityBadge from "./PriorityBadge.svelte";

	interface Props {
		approval: ApprovalDto;
	}

	let { approval }: Props = $props();

	function formatDate(iso: string): string {
		return new Date(iso).toLocaleString("de-DE", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	}

	const isExpiringSoon = $derived(() => {
		const expires = new Date(approval.expiresAt).getTime();
		const now = Date.now();
		return expires - now < 3600000 && expires > now;
	});
</script>

<a
	href="/approvals/{approval.id}"
	class="block rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md {!approval.isRead ? 'border-l-4 border-l-indigo-500' : ''}"
>
	<div class="flex items-start justify-between gap-2">
		<div class="min-w-0 flex-1">
			<h3 class="truncate text-sm font-semibold text-gray-900">{approval.action.title}</h3>
			<p class="mt-1 line-clamp-2 text-sm text-gray-500">{approval.action.description}</p>
		</div>
		<div class="flex flex-shrink-0 flex-col items-end gap-1">
			<StatusBadge status={approval.status} />
			<PriorityBadge priority={approval.action.priority} />
		</div>
	</div>
	<div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
		{#if approval.action.studentName}
			<span>Schüler: {approval.action.studentName}</span>
		{/if}
		{#if approval.action.className}
			<span>Klasse: {approval.action.className}</span>
		{/if}
		<span>Quelle: {approval.action.source}</span>
		<span>Erstellt: {formatDate(approval.createdAt)}</span>
		{#if isExpiringSoon()}
			<span class="font-medium text-red-600">Läuft bald ab!</span>
		{/if}
	</div>
</a>
