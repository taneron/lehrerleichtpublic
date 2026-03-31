<script lang="ts">
	import type { ApprovalStatsDto } from "$lib/types/approval";

	interface Props {
		stats: ApprovalStatsDto;
	}

	let { stats }: Props = $props();

	const cards = $derived([
		{ label: "Ausstehend", value: stats.totalPending, color: "text-yellow-600", bg: "bg-yellow-50" },
		{ label: "Genehmigt", value: stats.totalApproved, color: "text-green-600", bg: "bg-green-50" },
		{ label: "Abgelehnt", value: stats.totalRejected, color: "text-red-600", bg: "bg-red-50" },
		{ label: "Abgelaufen", value: stats.totalExpired, color: "text-gray-600", bg: "bg-gray-50" },
		{ label: "Hohe Priorität", value: stats.highPriorityPending, color: "text-orange-600", bg: "bg-orange-50" },
		{
			label: "Ø Antwortzeit",
			value: `${Math.round(stats.averageResponseTimeMinutes)} Min`,
			color: "text-indigo-600",
			bg: "bg-indigo-50",
		},
	]);
</script>

<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
	{#each cards as card}
		<div class="rounded-lg {card.bg} p-4">
			<p class="text-sm font-medium text-gray-600">{card.label}</p>
			<p class="mt-1 text-2xl font-semibold {card.color}">{card.value}</p>
		</div>
	{/each}
</div>
