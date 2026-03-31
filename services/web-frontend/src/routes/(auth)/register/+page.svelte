<script lang="ts">
	import { goto } from "$app/navigation";
	import { register } from "$lib/api/auth";
	import { getSchools } from "$lib/api/schools";
	import { ApiError } from "$lib/api/client";
	import type { SchoolDto } from "$lib/types/school";
	import { onMount } from "svelte";

	let firstName = $state("");
	let lastName = $state("");
	let title = $state("");
	let email = $state("");
	let password = $state("");
	let schoolId = $state("");
	let schools = $state<SchoolDto[]>([]);
	let isSubmitting = $state(false);
	let error = $state("");
	let loadingSchools = $state(true);

	onMount(async () => {
		try {
			schools = await getSchools();
		} catch {
			error = "Schulen konnten nicht geladen werden";
		} finally {
			loadingSchools = false;
		}
	});

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		error = "";
		isSubmitting = true;

		try {
			await register({
				email,
				password,
				firstName,
				lastName,
				title: title || undefined,
				schoolId,
			});
			goto("/dashboard");
		} catch (err) {
			if (err instanceof ApiError) {
				if (err.status === 409) {
					error = "Diese E-Mail-Adresse wird bereits verwendet";
				} else {
					error = err.message || "Registrierung fehlgeschlagen";
				}
			} else {
				error = "Verbindungsfehler. Bitte versuchen Sie es erneut.";
			}
		} finally {
			isSubmitting = false;
		}
	}
</script>

<svelte:head>
	<title>Registrieren - LehrerLeicht</title>
</svelte:head>

<div class="rounded-lg bg-white px-8 py-10 shadow">
	<h2 class="mb-6 text-center text-xl font-semibold text-gray-900">Konto erstellen</h2>

	{#if error}
		<div class="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>
	{/if}

	<form onsubmit={handleSubmit} class="space-y-4">
		<div class="grid grid-cols-2 gap-4">
			<div>
				<label for="firstName" class="block text-sm font-medium text-gray-700">Vorname</label>
				<input
					id="firstName"
					type="text"
					bind:value={firstName}
					required
					class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
				/>
			</div>
			<div>
				<label for="lastName" class="block text-sm font-medium text-gray-700">Nachname</label>
				<input
					id="lastName"
					type="text"
					bind:value={lastName}
					required
					class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
				/>
			</div>
		</div>
		<div>
			<label for="title" class="block text-sm font-medium text-gray-700">Titel (optional)</label>
			<input
				id="title"
				type="text"
				bind:value={title}
				placeholder="z.B. Mag., Dr."
				class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
			/>
		</div>
		<div>
			<label for="reg-email" class="block text-sm font-medium text-gray-700">E-Mail</label>
			<input
				id="reg-email"
				type="email"
				bind:value={email}
				required
				class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
				placeholder="lehrer@schule.at"
			/>
		</div>
		<div>
			<label for="reg-password" class="block text-sm font-medium text-gray-700">Passwort</label>
			<input
				id="reg-password"
				type="password"
				bind:value={password}
				required
				minlength={8}
				class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
			/>
			<p class="mt-1 text-xs text-gray-500">Min. 8 Zeichen, Groß- und Kleinbuchstaben, eine Zahl</p>
		</div>
		<div>
			<label for="school" class="block text-sm font-medium text-gray-700">Schule</label>
			<select
				id="school"
				bind:value={schoolId}
				required
				disabled={loadingSchools}
				class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
			>
				<option value="">{loadingSchools ? "Laden..." : "Schule auswählen..."}</option>
				{#each schools as school}
					<option value={school.id}>{school.name} ({school.shortName})</option>
				{/each}
			</select>
		</div>
		<button
			type="submit"
			disabled={isSubmitting || loadingSchools}
			class="flex w-full justify-center rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50"
		>
			{isSubmitting ? "Wird registriert..." : "Registrieren"}
		</button>
	</form>

	<p class="mt-4 text-center text-sm text-gray-600">
		Bereits ein Konto?
		<a href="/login" class="font-medium text-indigo-600 hover:text-indigo-500">Anmelden</a>
	</p>
</div>
