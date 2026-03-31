export type ToastType = "success" | "error" | "info" | "warning";

export interface Toast {
	id: number;
	message: string;
	type: ToastType;
}

let nextId = 0;

function createToastStore() {
	let toasts = $state<Toast[]>([]);

	function add(message: string, type: ToastType = "info", duration = 4000) {
		const id = nextId++;
		toasts.push({ id, message, type });
		setTimeout(() => remove(id), duration);
	}

	function remove(id: number) {
		toasts = toasts.filter((t) => t.id !== id);
	}

	return {
		get toasts() {
			return toasts;
		},
		success: (msg: string) => add(msg, "success"),
		error: (msg: string) => add(msg, "error", 6000),
		info: (msg: string) => add(msg, "info"),
		warning: (msg: string) => add(msg, "warning"),
		remove,
	};
}

export const toast = createToastStore();
