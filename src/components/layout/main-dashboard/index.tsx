import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";

const AuthenticatedLayout = () => {
	return (
		<div className="flex min-h-dvh w-full">
			<SidebarProvider>
				<AppSidebar />
				<div className="flex flex-1 flex-col">
					<header className="bg-card sticky top-0 z-50 flex h-13.75 items-center justify-between gap-6 border-b px-4 py-2 sm:px-6">
						<SidebarTrigger className="[&_svg]:!size-5" />
					</header>
					<main className="size-full flex-1">
						<Outlet />
					</main>
					<footer className="bg-card h-10 border-t">
						<div className="border-card-foreground/10 h-full bg-[repeating-linear-gradient(45deg,color-mix(in_oklab,var(--card-foreground)10%,transparent),color-mix(in_oklab,var(--card-foreground)10%,transparent)_1px,var(--card)_2px,var(--card)_15px)]" />
					</footer>
				</div>
			</SidebarProvider>
		</div>
	);
};

export default AuthenticatedLayout;
