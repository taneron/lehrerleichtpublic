<script lang="ts">
	import type { ApprovalDetailDto, OptionResponseDto } from "$lib/types/approval";
	import { approveAction, rejectAction } from "$lib/api/approvals";
	import { ApprovalStatus } from "$lib/types/common";
	import { toast } from "$lib/stores/toast.svelte";
	import ActionOptionInput from "./ActionOptionInput.svelte";

	interface Props {
		approval: ApprovalDetailDto;
		onActionComplete: () => void;
	}

	let { approval, onActionComplete }: Props = $props();

	let rejectionReason = $state("");
	let showRejectForm = $state(false);
	let isSubmitting = $state(false);
	let optionResponses = $state<Map<string, string>>(new Map());

	const isPending = $derived(approval.status === ApprovalStatus.Pending);

	function collectOptions(): OptionResponseDto[] {
		const responses: OptionResponseDto[] = [];
		for (const [optionId, value] of optionResponses) {
			if (value) {
				responses.push({ optionId, selectedValueJson: value });
			}
		}
		return responses;
	}

	async function handleApprove() {
		isSubmitting = true;
		try {
			await approveAction(approval.id, {
				selectedOptions: collectOptions(),
				deviceType: "web",
			});
			toast.success("Aktion genehmigt");
			onActionComplete();
		} catch (err) {
			toast.error("Genehmigung fehlgeschlagen");
		} finally {
			isSubmitting = false;
		}
	}

	async function handleReject() {
		if (!rejectionReason.trim()) {
			toast.warning("Bitte geben Sie einen Ablehnungsgrund an");
			return;
		}
		isSubmitting = true;
		try {
			await rejectAction(approval.id, {
				reason: rejectionReason,
				deviceType: "web",
			});
			toast.success("Aktion abgelehnt");
			onActionComplete();
		} catch (err) {
			toast.error("Ablehnung fehlgeschlagen");
		} finally {
			isSubmitting = false;
		}
	}

	function handleOptionChange(optionId: string, value: string) {
		optionResponses.set(optionId, value);
	}
</script>

{#if isPending}
	<div class="space-y-4">
		{#if approval.action.options.length > 0}
			<div class="space-y-3">
				<h3 class="text-sm font-semibold text-gray-900">Optionen</h3>
				{#each approval.action.options.sort((a, b) => a.sortOrder - b.sortOrder) as option (option.id)}
					<ActionOptionInput
						{option}
						onChange={(value) => handleOptionChange(option.id, value)}
					/>
				{/each}
			</div>
		{/if}

		<div class="flex flex-wrap gap-3">
			<button
				onclick={handleApprove}
				disabled={isSubmitting}
				class="rounded-lg bg-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-green-500 disabled:opacity-50"
			>
				{isSubmitting ? "Wird verarbeitet..." : "Genehmigen"}
			</button>
			<button
				onclick={() => (showRejectForm = !showRejectForm)}
				disabled={isSubmitting}
				class="rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-500 disabled:opacity-50"
			>
				Ablehnen
			</button>
		</div>

		{#if showRejectForm}
			<div class="space-y-2">
				<label for="rejection-reason" class="block text-sm font-medium text-gray-700"
					>Ablehnungsgrund</label
				>
				<textarea
					id="rejection-reason"
					bind:value={rejectionReason}
					rows={3}
					class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
					placeholder="Bitte geben Sie den Grund für die Ablehnung an..."
				></textarea>
				<button
					onclick={handleReject}
					disabled={isSubmitting}
					class="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500 disabled:opacity-50"
				>
					Ablehnung bestätigen
				</button>
			</div>
		{/if}
	</div>
{/if}
