import { Outlet } from "react-router-dom";
import { LayoutProvider } from "@/contexts/layout-provider";
import { AppSidebar } from "./app-sidebar";

export default function DashboardLayout() {
	return (
		<LayoutProvider>
			<div className="flex">
				
			</div>
			<AppSidebar />
			<Outlet />
		</LayoutProvider>
	);
}
