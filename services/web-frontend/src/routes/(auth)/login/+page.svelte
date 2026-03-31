<script lang="ts">
	import { goto } from "$app/navigation";
	import { login } from "$lib/api/auth";
	import { auth } from "$lib/auth/auth.svelte";
	import { toast } from "$lib/stores/toast.svelte";
	import { ApiError } from "$lib/api/client";

	let email = $state("");
	let password = $state("");
	let isSubmitting = $state(false);
	let error = $state("");

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		error = "";
		isSubmitting = true;

		try {
			await login({ email, password });
			goto("/dashboard");
		} catch (err) {
			if (err instanceof ApiError) {
				if (err.status === 401) {
					error = "Ungültige E-Mail oder Passwort";
				} else if (err.status === 423) {
					error = "Konto gesperrt. Bitte versuchen Sie es später erneut.";
				} else {
					error = err.message || "Anmeldung fehlgeschlagen";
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
	<title>Anmelden - LehrerLeicht</title>
</svelte:head>

<div class="rounded-lg bg-white px-8 py-10 shadow">
	<h2 class="mb-6 text-center text-xl font-semibold text-gray-900">Anmelden</h2>

	{#if error}
		<div class="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>
	{/if}

	<form onsubmit={handleSubmit} class="space-y-4">
		<div>
			<label for="email" class="block text-sm font-medium text-gray-700">E-Mail</label>
			<input
				id="email"
				type="email"
				bind:value={email}
				required
				class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
				placeholder="lehrer@schule.at"
			/>
		</div>
		<div>
			<label for="password" class="block text-sm font-medium text-gray-700">Passwort</label>
			<input
				id="password"
				type="password"
				bind:value={password}
				required
				minlength={8}
				class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
			/>
		</div>
		<button
			type="submit"
			disabled={isSubmitting}
			class="flex w-full justify-center rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50"
		>
			{isSubmitting ? "Wird angemeldet..." : "Anmelden"}
		</button>
	</form>

	<p class="mt-4 text-center text-sm text-gray-600">
		Noch kein Konto?
		<a href="/register" class="font-medium text-indigo-600 hover:text-indigo-500">Registrieren</a>
	</p>
</div>
