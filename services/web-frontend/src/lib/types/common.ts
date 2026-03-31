export interface PagedResult<T> {
	items: T[];
	totalCount: number;
	page: number;
	pageSize: number;
}

export enum ApprovalStatus {
	Pending = "Pending",
	Approved = "Approved",
	Rejected = "Rejected",
	Expired = "Expired",
	Cancelled = "Cancelled",
}

export enum ActionType {
	AbsenceEntry = "AbsenceEntry",
	AbsenceConfirmation = "AbsenceConfirmation",
	MessageReply = "MessageReply",
	GradeEntry = "GradeEntry",
	HomeworkAssignment = "HomeworkAssignment",
	EventReminder = "EventReminder",
	DocumentShare = "DocumentShare",
	MeetingSchedule = "MeetingSchedule",
	BehaviorNote = "BehaviorNote",
	Other = "Other",
}

export enum ActionSource {
	SchoolFox = "SchoolFox",
	WebUntis = "WebUntis",
	Email = "Email",
	Sokrates = "Sokrates",
	Teams = "Teams",
	Manual = "Manual",
	VoiceMemo = "VoiceMemo",
}

export enum Priority {
	Low = "Low",
	Normal = "Normal",
	High = "High",
	Urgent = "Urgent",
}

export enum ActionOptionType {
	SingleSelect = "SingleSelect",
	MultiSelect = "MultiSelect",
	FreeText = "FreeText",
	Date = "Date",
	Confirm = "Confirm",
}

export enum ActionHistoryType {
	Created = "Created",
	Viewed = "Viewed",
	Approved = "Approved",
	Rejected = "Rejected",
	Expired = "Expired",
	Cancelled = "Cancelled",
	NotificationSent = "NotificationSent",
	ExecutionStarted = "ExecutionStarted",
	ExecutionCompleted = "ExecutionCompleted",
	ExecutionFailed = "ExecutionFailed",
	Modified = "Modified",
}
