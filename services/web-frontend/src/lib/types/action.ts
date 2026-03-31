import type { ActionHistoryType } from "./common.ts";

export interface ActionHistoryDto {
	id: string;
	approvalId: string;
	teacherId?: string;
	actionType: ActionHistoryType;
	description: string;
	previousState?: string;
	newState?: string;
	timestamp: string;
}
