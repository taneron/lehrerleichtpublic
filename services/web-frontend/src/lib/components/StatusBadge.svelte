<script lang="ts">
	import { ApprovalStatus } from "$lib/types/common";

	interface Props {
		status: ApprovalStatus | string;
	}

	let { status }: Props = $props();

	const styles: Record<string, string> = {
		[ApprovalStatus.Pending]: "bg-yellow-100 text-yellow-800",
		[ApprovalStatus.Approved]: "bg-green-100 text-green-800",
		[ApprovalStatus.Rejected]: "bg-red-100 text-red-800",
		[ApprovalStatus.Expired]: "bg-gray-100 text-gray-800",
		[ApprovalStatus.Cancelled]: "bg-gray-100 text-gray-500",
	};

	const labels: Record<string, string> = {
		[ApprovalStatus.Pending]: "Ausstehend",
		[ApprovalStatus.Approved]: "Genehmigt",
		[ApprovalStatus.Rejected]: "Abgelehnt",
		[ApprovalStatus.Expired]: "Abgelaufen",
		[ApprovalStatus.Cancelled]: "Abgebrochen",
	};
</script>

<span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium {styles[status] ?? 'bg-gray-100 text-gray-800'}">
	{labels[status] ?? status}
</span>
