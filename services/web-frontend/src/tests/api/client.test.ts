import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// Mock $env/dynamic/public before importing client
vi.mock("$env/dynamic/public", () => ({
	env: { PUBLIC_API_URL: "http://test-api:5045" },
}));

// Mock the auth module
vi.mock("$lib/auth/auth.svelte", () => ({
	auth: {
		token: null as string | null,
		logout: vi.fn(),
	},
}));

import { apiFetch, ApiError } from "$lib/api/client";
import { auth } from "$lib/auth/auth.svelte";

describe("apiFetch", () => {
	beforeEach(() => {
		vi.stubGlobal(
			"fetch",
			vi.fn(() =>
				Promise.resolve({
					ok: true,
					status: 200,
					json: () => Promise.resolve({ data: "test" }),
				}),
			),
		);
		(auth as { token: string | null }).token = null;
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("makes a GET request to the correct URL", async () => {
		await apiFetch("/api/test");
		expect(fetch).toHaveBeenCalledWith(
			"http://test-api:5045/api/test",
			expect.objectContaining({ credentials: "include" }),
		);
	});

	it("includes Authorization header when token is set", async () => {
		(auth as { token: string | null }).token = "test-jwt-token";
		await apiFetch("/api/test");

		const call = vi.mocked(fetch).mock.calls[0];
		const headers = call[1]?.headers as Headers;
		expect(headers.get("Authorization")).toBe("Bearer test-jwt-token");
	});

	it("returns parsed JSON on success", async () => {
		const result = await apiFetch("/api/test");
		expect(result).toEqual({ data: "test" });
	});

	it("returns undefined for 204 responses", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(() => Promise.resolve({ ok: true, status: 204 })),
		);

		const result = await apiFetch("/api/test");
		expect(result).toBeUndefined();
	});

	it("throws ApiError on non-ok responses", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(() =>
				Promise.resolve({
					ok: false,
					status: 400,
					statusText: "Bad Request",
					text: () => Promise.resolve("Validation failed"),
				}),
			),
		);

		await expect(apiFetch("/api/test")).rejects.toThrow(ApiError);
		await expect(apiFetch("/api/test")).rejects.toMatchObject({
			status: 400,
			message: "Validation failed",
		});
	});

	it("calls auth.logout and redirects on 401", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(() =>
				Promise.resolve({
					ok: false,
					status: 401,
					statusText: "Unauthorized",
					text: () => Promise.resolve(""),
				}),
			),
		);

		// Mock window.location
		const locationMock = { href: "" };
		vi.stubGlobal("window", { location: locationMock });

		await expect(apiFetch("/api/test")).rejects.toThrow(ApiError);
		expect(auth.logout).toHaveBeenCalled();
		expect(locationMock.href).toBe("/login");
	});

	it("sets Content-Type for requests with body", async () => {
		await apiFetch("/api/test", {
			method: "POST",
			body: JSON.stringify({ name: "test" }),
		});

		const call = vi.mocked(fetch).mock.calls[0];
		const headers = call[1]?.headers as Headers;
		expect(headers.get("Content-Type")).toBe("application/json");
	});
});
