import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { sidebarData } from "./data/sidebar-data";
import Header from "./header";
import { PageSidebar } from "./page-sidebar";

export default function DashboardLayout() {
	const { t } = useTranslation();
	const sidebarNavigationItems = sidebarData(t);
	
	return (
		<div className="flex h-[100vh] bg-accent no-scrollbar">
			<div className="m-1">
				<PageSidebar sidebarRoutes={sidebarNavigationItems} />
			</div>
			<main className="relative flex w-full flex-col min-h-screen overflow-y-auto overflow-x-hidden gap-3">
				<Header />
				<div className="mx-1.5">
					<Outlet />
				</div>
			</main>
		</div>
	);
}
