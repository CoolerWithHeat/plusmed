import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { sidebarData } from "./data/sidebar-data";
import Header from "./header";
import { PageSidebar } from "./sidebar";

export default function AuthentificatedLayout() {
	const { t } = useTranslation();
	const sidebarNavigationItems = sidebarData(t);
	return (
		<div className="flex h-screen">
			<PageSidebar sidebarRoutes={{ navGroups: [] }} />
			<main className="relative flex w-full flex-col overflow-y-auto h-screen">
				<div className="border-b">
					<Header />
				</div>
				<Outlet />
			</main>
		</div>
	);
}
