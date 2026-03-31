export interface TokenDto {
	accessToken: string;
	refreshToken: string;
	expiresAt: string;
}

export interface LoginDto {
	email: string;
	password: string;
}

export interface RegisterTeacherDto {
	email: string;
	password: string;
	firstName: string;
	lastName: string;
	title?: string;
	schoolId: string;
}

export interface TeacherDto {
	id: string;
	email: string;
	firstName: string;
	lastName: string;
	title?: string;
	profileImageUrl?: string;
	schoolId: string;
	schoolName?: string;
	subjects?: string;
	classes?: string;
	isActive: boolean;
	preferredLanguage: string;
	createdAt: string;
	lastLoginAt?: string;
}
