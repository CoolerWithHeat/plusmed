import type { LinkProps } from "react-router-dom";

export type BaseNavItem = {
	title: string;
	badge?: string;
	icon?: React.ElementType;
	disabled?: boolean;
	children?: BaseNavItem[];
	id: string;
	url: string;
	roles?: string[];
};

type NavLink = BaseNavItem & {
	url: LinkProps["to"] | (string & {});
	items?: never;
	roles?: string[];
};

type NavCollapsible = BaseNavItem & {
	items: (BaseNavItem & { url: LinkProps["to"] | (string & {}) })[];
	url?: never;
	roles?: string[];
};

type NavItem = NavCollapsible | NavLink;

type NavGroup = {
	title: string;
	items: NavItem[];
	url?: string;
	id: string;
	isComingSoon?: boolean;
};

type SidebarData = {
	navGroups: NavGroup[];
};

export type { NavCollapsible, NavGroup, NavItem, NavLink, SidebarData };
