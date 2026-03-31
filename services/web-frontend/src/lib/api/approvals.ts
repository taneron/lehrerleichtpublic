import type {
	ApprovalDecisionDto,
	ApprovalDetailDto,
	ApprovalDto,
	ApprovalStatsDto,
	RejectionDto,
} from "$lib/types/approval";
import type { PagedResult } from "$lib/types/common";
import { apiFetch } from "./client.ts";

export interface ApprovalFilters {
	page?: number;
	pageSize?: number;
	status?: string;
	priority?: string;
}

export async function getApprovals(filters: ApprovalFilters = {}): Promise<PagedResult<ApprovalDto>> {
	const params = new URLSearchParams();
	if (filters.page) params.set("page", String(filters.page));
	if (filters.pageSize) params.set("pageSize", String(filters.pageSize));
	if (filters.status) params.set("status", filters.status);
	if (filters.priority) params.set("priority", filters.priority);
	const qs = params.toString();
	return apiFetch<PagedResult<ApprovalDto>>(`/api/approvals${qs ? `?${qs}` : ""}`);
}

export async function getApproval(id: string): Promise<ApprovalDetailDto> {
	return apiFetch<ApprovalDetailDto>(`/api/approvals/${id}`);
}

export async function approveAction(
	id: string,
	dto: ApprovalDecisionDto = {},
): Promise<ApprovalResultDto> {
	return apiFetch<ApprovalResultDto>(`/api/approvals/${id}/approve`, {
		method: "POST",
		body: JSON.stringify(dto),
	});
}

export async function rejectAction(id: string, dto: RejectionDto): Promise<ApprovalResultDto> {
	return apiFetch<ApprovalResultDto>(`/api/approvals/${id}/reject`, {
		method: "POST",
		body: JSON.stringify(dto),
	});
}

export async function markAsRead(id: string): Promise<void> {
	return apiFetch<void>(`/api/approvals/${id}/read`, { method: "POST" });
}

export async function getStats(): Promise<ApprovalStatsDto> {
	return apiFetch<ApprovalStatsDto>("/api/approvals/stats");
}

interface ApprovalResultDto {
	id: string;
	status: string;
	processedAt: string;
}
