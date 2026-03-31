<script lang="ts">
	import { goto } from "$app/navigation";
	import { auth } from "$lib/auth/auth.svelte";
	import { onMount } from "svelte";

	onMount(() => {
		if (auth.isAuthenticated) {
			goto("/dashboard");
		} else {
			goto("/login");
		}
	});
</script>

<div class="flex h-screen items-center justify-center">
	<div class="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
</div>
