import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { sidebarData } from "./data/sidebar-data";
import Header from "./header";
import { PageSidebar } from "./page-sidebar";

export default function AuthentificatedLayout() {
	const { t } = useTranslation();
	const sidebarNavigationItems = sidebarData(t);
	return (
		<div className="flex h-screen bg-accent">
			<div className="m-1">
				<PageSidebar sidebarRoutes={sidebarNavigationItems} />
			</div>
			<main className="relative flex w-full flex-col h-screen overflow-y-auto overflow-x-hidden gap-3">
				<Header />
				<div className="mx-4">
					<Outlet />
				</div>
			</main>
		</div>
	);
}
