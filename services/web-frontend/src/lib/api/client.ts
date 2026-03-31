import { env } from "$env/dynamic/public";
import { auth } from "$lib/auth/auth.svelte";

const BASE_URL = env.PUBLIC_API_URL ?? "http://localhost:5045";

export class ApiError extends Error {
	constructor(
		public status: number,
		message: string,
	) {
		super(message);
		this.name = "ApiError";
	}
}

interface FetchOptions extends RequestInit {
	noAuthRedirect?: boolean;
}

export async function apiFetch<T>(
	path: string,
	options: FetchOptions = {},
): Promise<T> {
	const { noAuthRedirect, ...init } = options;
	const headers = new Headers(init.headers);

	if (auth.token) {
		headers.set("Authorization", `Bearer ${auth.token}`);
	}

	if (init.body && !headers.has("Content-Type")) {
		headers.set("Content-Type", "application/json");
	}

	const res = await fetch(`${BASE_URL}${path}`, {
		...init,
		headers,
		credentials: "include",
	});

	if (res.status === 401 && !noAuthRedirect) {
		auth.logout();
		if (typeof window !== "undefined") {
			window.location.href = "/login";
		}
		throw new ApiError(401, "Unauthorized");
	}

	if (!res.ok) {
		const text = await res.text();
		throw new ApiError(res.status, text || res.statusText);
	}

	if (res.status === 204) {
		return undefined as T;
	}

	return res.json();
}

export function apiUrl(path: string): string {
	return `${BASE_URL}${path}`;
}
