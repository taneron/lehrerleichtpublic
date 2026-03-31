import type { TeacherDto, TokenDto } from "$lib/types/auth";

interface AuthState {
	token: string | null;
	refreshToken: string | null;
	expiresAt: Date | null;
	user: TeacherDto | null;
	isLoading: boolean;
}

function createAuth() {
	let state = $state<AuthState>({
		token: null,
		refreshToken: null,
		expiresAt: null,
		user: null,
		isLoading: false,
	});

	let refreshTimer: ReturnType<typeof setTimeout> | null = null;

	const isAuthenticated = $derived(!!state.token && !!state.user);

	function setTokens(dto: TokenDto) {
		state.token = dto.accessToken;
		state.refreshToken = dto.refreshToken;
		state.expiresAt = new Date(dto.expiresAt);
		scheduleRefresh();
	}

	function setUser(user: TeacherDto) {
		state.user = user;
	}

	function setLoading(loading: boolean) {
		state.isLoading = loading;
	}

	function scheduleRefresh() {
		clearRefreshTimer();
		if (!state.expiresAt) return;

		const now = Date.now();
		const expiresIn = state.expiresAt.getTime() - now;
		const refreshAt = expiresIn * 0.8;

		if (refreshAt <= 0) return;

		refreshTimer = setTimeout(async () => {
			try {
				const { refreshTokens } = await import("$lib/api/auth");
				await refreshTokens();
			} catch {
				logout();
			}
		}, refreshAt);
	}

	function clearRefreshTimer() {
		if (refreshTimer) {
			clearTimeout(refreshTimer);
			refreshTimer = null;
		}
	}

	function logout() {
		clearRefreshTimer();
		state.token = null;
		state.refreshToken = null;
		state.expiresAt = null;
		state.user = null;
	}

	return {
		get token() {
			return state.token;
		},
		get refreshToken() {
			return state.refreshToken;
		},
		get user() {
			return state.user;
		},
		get isAuthenticated() {
			return isAuthenticated;
		},
		get isLoading() {
			return state.isLoading;
		},
		setTokens,
		setUser,
		setLoading,
		logout,
	};
}

export const auth = createAuth();
