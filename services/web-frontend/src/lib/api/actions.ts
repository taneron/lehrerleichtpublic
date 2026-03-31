import type { ActionHistoryDto } from "$lib/types/action";
import type { PagedResult } from "$lib/types/common";
import { apiFetch } from "./client.ts";

export async function getHistory(
	page = 1,
	pageSize = 20,
): Promise<PagedResult<ActionHistoryDto>> {
	return apiFetch<PagedResult<ActionHistoryDto>>(
		`/api/actions/history?page=${page}&pageSize=${pageSize}`,
	);
}

export async function getHistoryById(id: string): Promise<ActionHistoryDto> {
	return apiFetch<ActionHistoryDto>(`/api/actions/history/${id}`);
}
