import type { ReactNode } from "react";

export type UserRole = "admin" | "doctor" | "patient" | "guest";

export interface RouteConfig {
	path: string;
	element: ReactNode;
	title?: string;
	roles: UserRole[];
	isComingSoon?: boolean;
	isMaintenance?: boolean;
	requiresAuth?: boolean;
	layout?: "auth" | "dashboard" | "main-landing" | "none";
	children?: RouteConfig[];
	index?: boolean;
	id?: string;
	icon?: React.ElementType;
	disabled?: boolean;
}
