import { redirect } from "@sveltejs/kit";
import { auth } from "$lib/auth/auth.svelte";

export const ssr = false;

export function load() {
	if (!auth.isAuthenticated) {
		redirect(302, "/login");
	}
}
