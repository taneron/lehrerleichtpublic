export interface SchoolDto {
	id: string;
	name: string;
	shortName: string;
	schoolCode: string;
	type: string;
	street: string;
	postalCode: string;
	city: string;
	state?: string;
	phone?: string;
	email?: string;
	website?: string;
	subscriptionTier: string;
	isActive: boolean;
	teacherCount: number;
	createdAt: string;
}
