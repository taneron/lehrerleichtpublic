<script lang="ts">
	import { Priority } from "$lib/types/common";

	interface Props {
		priority: Priority | string;
	}

	let { priority }: Props = $props();

	const styles: Record<string, string> = {
		[Priority.Low]: "bg-slate-100 text-slate-700",
		[Priority.Normal]: "bg-blue-100 text-blue-700",
		[Priority.High]: "bg-orange-100 text-orange-700",
		[Priority.Urgent]: "bg-red-100 text-red-700",
	};

	const labels: Record<string, string> = {
		[Priority.Low]: "Niedrig",
		[Priority.Normal]: "Normal",
		[Priority.High]: "Hoch",
		[Priority.Urgent]: "Dringend",
	};
</script>

<span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium {styles[priority] ?? 'bg-gray-100 text-gray-800'}">
	{labels[priority] ?? priority}
</span>
