import * as signalR from "@microsoft/signalr";
import { auth } from "$lib/auth/auth.svelte";
import { apiUrl } from "$lib/api/client";

type EventCallback = (...args: unknown[]) => void;

function createSignalRConnection() {
	let connection = $state<signalR.HubConnection | null>(null);
	let isConnected = $state(false);

	async function start() {
		if (connection) await stop();

		const token = auth.token;
		if (!token) return;

		const conn = new signalR.HubConnectionBuilder()
			.withUrl(apiUrl("/hubs/approvals"), {
				accessTokenFactory: () => auth.token ?? "",
			})
			.withAutomaticReconnect()
			.configureLogging(signalR.LogLevel.Warning)
			.build();

		conn.onclose(() => {
			isConnected = false;
		});

		conn.onreconnected(() => {
			isConnected = true;
		});

		conn.onreconnecting(() => {
			isConnected = false;
		});

		try {
			await conn.start();
			connection = conn;
			isConnected = true;

			const schoolId = auth.user?.schoolId;
			if (schoolId) {
				await conn.invoke("SubscribeToSchool", schoolId);
			}
		} catch (err) {
			console.error("SignalR connection failed:", err);
			isConnected = false;
		}
	}

	async function stop() {
		if (connection) {
			try {
				await connection.stop();
			} catch {
				// ignore stop errors
			}
			connection = null;
			isConnected = false;
		}
	}

	function on(event: string, callback: EventCallback) {
		connection?.on(event, callback);
	}

	function off(event: string, callback: EventCallback) {
		connection?.off(event, callback);
	}

	return {
		get isConnected() {
			return isConnected;
		},
		get connection() {
			return connection;
		},
		start,
		stop,
		on,
		off,
	};
}

export const signalr = createSignalRConnection();
