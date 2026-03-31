import type { SchoolDto } from "$lib/types/school";
import { apiFetch } from "./client.ts";

export async function getSchools(): Promise<SchoolDto[]> {
	return apiFetch<SchoolDto[]>("/api/schools", { noAuthRedirect: true });
}
