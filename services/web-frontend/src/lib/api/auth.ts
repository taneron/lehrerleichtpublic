import { auth } from "$lib/auth/auth.svelte";
import type { LoginDto, RegisterTeacherDto, TeacherDto, TokenDto } from "$lib/types/auth";
import { apiFetch } from "./client.ts";

export async function login(dto: LoginDto): Promise<void> {
	auth.setLoading(true);
	try {
		const tokens = await apiFetch<TokenDto>("/api/auth/login", {
			method: "POST",
			body: JSON.stringify(dto),
		});
		auth.setTokens(tokens);
		const user = await apiFetch<TeacherDto>("/api/auth/me");
		auth.setUser(user);
	} finally {
		auth.setLoading(false);
	}
}

export async function register(dto: RegisterTeacherDto): Promise<void> {
	auth.setLoading(true);
	try {
		const tokens = await apiFetch<TokenDto>("/api/auth/register", {
			method: "POST",
			body: JSON.stringify(dto),
		});
		auth.setTokens(tokens);
		const user = await apiFetch<TeacherDto>("/api/auth/me");
		auth.setUser(user);
	} finally {
		auth.setLoading(false);
	}
}

export async function refreshTokens(): Promise<void> {
	if (!auth.refreshToken) throw new Error("No refresh token");
	const tokens = await apiFetch<TokenDto>("/api/auth/refresh", {
		method: "POST",
		body: JSON.stringify({ refreshToken: auth.refreshToken }),
	});
	auth.setTokens(tokens);
}

export async function logout(): Promise<void> {
	try {
		await apiFetch<void>("/api/auth/logout", { method: "POST" });
	} finally {
		auth.logout();
	}
}
