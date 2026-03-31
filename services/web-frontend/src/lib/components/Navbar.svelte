<script lang="ts">
	import { auth } from "$lib/auth/auth.svelte";
	import { logout } from "$lib/api/auth";
	import { goto } from "$app/navigation";
	import { page } from "$app/state";

	interface Props {
		pendingCount?: number;
	}

	let { pendingCount = 0 }: Props = $props();

	let menuOpen = $state(false);

	async function handleLogout() {
		await logout();
		goto("/login");
	}

	function isActive(path: string): boolean {
		return page.url.pathname.startsWith(path);
	}
</script>

<nav class="border-b border-gray-200 bg-white">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex h-16 items-center justify-between">
			<div class="flex items-center gap-8">
				<a href="/dashboard" class="text-xl font-bold text-indigo-600">LehrerLeicht</a>
				<div class="hidden sm:flex sm:gap-1">
					<a
						href="/dashboard"
						class="rounded-md px-3 py-2 text-sm font-medium {isActive('/dashboard')
							? 'bg-indigo-50 text-indigo-700'
							: 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}"
					>
						Dashboard
					</a>
					<a
						href="/approvals"
						class="relative rounded-md px-3 py-2 text-sm font-medium {isActive('/approvals')
							? 'bg-indigo-50 text-indigo-700'
							: 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}"
					>
						Genehmigungen
						{#if pendingCount > 0}
							<span
								class="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white"
							>
								{pendingCount}
							</span>
						{/if}
					</a>
					<a
						href="/history"
						class="rounded-md px-3 py-2 text-sm font-medium {isActive('/history')
							? 'bg-indigo-50 text-indigo-700'
							: 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}"
					>
						Verlauf
					</a>
				</div>
			</div>

			<div class="flex items-center gap-4">
				{#if auth.user}
					<span class="hidden text-sm text-gray-600 sm:block">
						{auth.user.firstName} {auth.user.lastName}
					</span>
				{/if}
				<button
					onclick={handleLogout}
					class="rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
				>
					Abmelden
				</button>
				<!-- Mobile menu button -->
				<button
					onclick={() => (menuOpen = !menuOpen)}
					class="rounded-md p-2 text-gray-600 sm:hidden hover:bg-gray-100"
					aria-label="Menü öffnen"
				>
					<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
					</svg>
				</button>
			</div>
		</div>

		{#if menuOpen}
			<div class="border-t border-gray-200 pb-3 sm:hidden">
				<a href="/dashboard" class="block px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50" onclick={() => (menuOpen = false)}>Dashboard</a>
				<a href="/approvals" class="block px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50" onclick={() => (menuOpen = false)}>
					Genehmigungen {#if pendingCount > 0}<span class="ml-1 rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">{pendingCount}</span>{/if}
				</a>
				<a href="/history" class="block px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50" onclick={() => (menuOpen = false)}>Verlauf</a>
			</div>
		{/if}
	</div>
</nav>
