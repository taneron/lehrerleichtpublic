import type { ActionHistoryDto } from "./action.ts";
import type {
	ActionOptionType,
	ActionSource,
	ActionType,
	ApprovalStatus,
	Priority,
} from "./common.ts";

export interface ActionOptionDto {
	id: string;
	type: ActionOptionType;
	label: string;
	helpText?: string;
	isRequired: boolean;
	sortOrder: number;
	choicesJson?: string;
	selectedValueJson?: string;
}

export interface PendingActionDto {
	id: string;
	type: ActionType;
	source: ActionSource;
	priority: Priority;
	title: string;
	description: string;
	studentName?: string;
	className?: string;
	parentName?: string;
	targetSystem: string;
	originalMessagePreview?: string;
	originalMessageTimestamp?: string;
	confidenceScore: number;
	aiReasoning?: string;
	options: ActionOptionDto[];
}

export interface ApprovalDto {
	id: string;
	correlationId: string;
	teacherId: string;
	status: ApprovalStatus;
	action: PendingActionDto;
	createdAt: string;
	expiresAt: string;
	processedAt?: string;
	isRead: boolean;
	readAt?: string;
}

export interface ApprovalDetailDto {
	id: string;
	correlationId: string;
	teacherId: string;
	status: ApprovalStatus;
	action: PendingActionDto;
	createdAt: string;
	expiresAt: string;
	processedAt?: string;
	processedByDeviceType?: string;
	rejectionReason?: string;
	isRead: boolean;
	readAt?: string;
	history: ActionHistoryDto[];
}

export interface ApprovalStatsDto {
	totalPending: number;
	totalApproved: number;
	totalRejected: number;
	totalExpired: number;
	highPriorityPending: number;
	averageResponseTimeMinutes: number;
}

export interface ApprovalDecisionDto {
	deviceId?: string;
	deviceType?: string;
	selectedOptions?: OptionResponseDto[];
}

export interface RejectionDto {
	reason: string;
	deviceId?: string;
	deviceType?: string;
}

export interface OptionResponseDto {
	optionId: string;
	selectedValueJson: string;
}
