<script lang="ts">
	import type { ActionOptionDto } from "$lib/types/approval";
	import { ActionOptionType } from "$lib/types/common";

	interface Props {
		option: ActionOptionDto;
		onChange: (value: string) => void;
	}

	let { option, onChange }: Props = $props();

	let textValue = $state(option.selectedValueJson ?? "");

	function parseChoices(json?: string): string[] {
		try {
			return json ? JSON.parse(json) : [];
		} catch {
			return [];
		}
	}

	let choices = $derived(parseChoices(option.choicesJson));

	function handleInput(value: string) {
		textValue = value;
		onChange(JSON.stringify(value));
	}
</script>

<div class="space-y-1">
	<label class="block text-sm font-medium text-gray-700">
		{option.label}
		{#if option.isRequired}<span class="text-red-500">*</span>{/if}
	</label>
	{#if option.helpText}
		<p class="text-xs text-gray-500">{option.helpText}</p>
	{/if}

	{#if option.type === ActionOptionType.FreeText}
		<textarea
			value={textValue}
			oninput={(e) => handleInput(e.currentTarget.value)}
			rows={2}
			class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
		></textarea>
	{:else if option.type === ActionOptionType.SingleSelect}
		<select
			onchange={(e) => onChange(JSON.stringify(e.currentTarget.value))}
			class="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
		>
			<option value="">Bitte wählen...</option>
			{#each choices as c}
				<option value={c}>{c}</option>
			{/each}
		</select>
	{:else if option.type === ActionOptionType.Date}
		<input
			type="date"
			oninput={(e) => onChange(JSON.stringify(e.currentTarget.value))}
			class="block rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
		/>
	{:else if option.type === ActionOptionType.Confirm}
		<label class="flex items-center gap-2">
			<input
				type="checkbox"
				onchange={(e) => onChange(JSON.stringify(e.currentTarget.checked))}
				class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
			/>
			<span class="text-sm text-gray-700">Bestätigen</span>
		</label>
	{:else}
		<!-- MultiSelect or fallback -->
		{#each choices as c}
			<label class="flex items-center gap-2">
				<input
					type="checkbox"
					value={c}
					onchange={(e) => {
						// For multi-select, collect all checked values
						const parent = e.currentTarget.closest('.space-y-1');
						const checked = parent ? Array.from(parent.querySelectorAll('input[type=checkbox]:checked')).map((el) => (el as HTMLInputElement).value) : [];
						onChange(JSON.stringify(checked));
					}}
					class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
				/>
				<span class="text-sm text-gray-700">{c}</span>
			</label>
		{/each}
	{/if}
</div>
