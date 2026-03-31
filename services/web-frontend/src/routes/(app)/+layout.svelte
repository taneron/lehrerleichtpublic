<script lang="ts">
	import type { Snippet } from "svelte";
	import { onMount, onDestroy } from "svelte";
	import Navbar from "$lib/components/Navbar.svelte";
	import { signalr } from "$lib/signalr/connection.svelte";
	import { auth } from "$lib/auth/auth.svelte";
	import { toast } from "$lib/stores/toast.svelte";

	let { children }: { children: Snippet } = $props();
	let pendingCount = $state(0);

	onMount(async () => {
		await signalr.start();

		signalr.on("NewApproval", (approval: unknown) => {
			pendingCount++;
			toast.info("Neue Genehmigungsanfrage eingegangen");
		});

		signalr.on("ApprovalProcessed", () => {
			if (pendingCount > 0) pendingCount--;
		});

		signalr.on("ApprovalExpired", () => {
			if (pendingCount > 0) pendingCount--;
			toast.warning("Eine Genehmigung ist abgelaufen");
		});

		// Fetch initial pending count
		try {
			const { getStats } = await import("$lib/api/approvals");
			const stats = await getStats();
			pendingCount = stats.totalPending;
		} catch {
			// stats not critical
		}
	});

	onDestroy(() => {
		signalr.stop();
	});
</script>

<div class="min-h-screen bg-gray-50">
	<Navbar {pendingCount} />
	<main class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
		{@render children()}
	</main>
</div>
