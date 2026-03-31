import { describe, it, expect, vi, beforeEach } from "vitest";

// We need to test the auth store in isolation
// Since it uses Svelte 5 runes, we test the public API

vi.mock("$env/dynamic/public", () => ({
	env: { PUBLIC_API_URL: "http://test-api:5045" },
}));

describe("auth store", () => {
	let auth: typeof import("$lib/auth/auth.svelte").auth;

	beforeEach(async () => {
		vi.resetModules();
		const mod = await import("$lib/auth/auth.svelte");
		auth = mod.auth;
	});

	it("starts unauthenticated", () => {
		expect(auth.token).toBeNull();
		expect(auth.user).toBeNull();
		expect(auth.isAuthenticated).toBe(false);
	});

	it("sets tokens correctly", () => {
		auth.setTokens({
			accessToken: "test-token",
			refreshToken: "test-refresh",
			expiresAt: new Date(Date.now() + 3600000).toISOString(),
		});
		expect(auth.token).toBe("test-token");
		expect(auth.refreshToken).toBe("test-refresh");
	});

	it("sets user correctly", () => {
		auth.setUser({
			id: "1",
			email: "test@test.at",
			firstName: "Test",
			lastName: "User",
			schoolId: "school-1",
			isActive: true,
			preferredLanguage: "de",
			createdAt: new Date().toISOString(),
		});
		expect(auth.user?.firstName).toBe("Test");
	});

	it("clears state on logout", () => {
		auth.setTokens({
			accessToken: "test-token",
			refreshToken: "test-refresh",
			expiresAt: new Date(Date.now() + 3600000).toISOString(),
		});
		auth.setUser({
			id: "1",
			email: "test@test.at",
			firstName: "Test",
			lastName: "User",
			schoolId: "school-1",
			isActive: true,
			preferredLanguage: "de",
			createdAt: new Date().toISOString(),
		});

		auth.logout();
		expect(auth.token).toBeNull();
		expect(auth.user).toBeNull();
		expect(auth.isAuthenticated).toBe(false);
	});
});
