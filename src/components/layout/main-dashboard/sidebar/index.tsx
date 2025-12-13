import { type FC, memo, useRef } from "react";
import { useDeviceWidth } from "@/hooks/use-device-width";
import { useOutsideAlerter } from "@/hooks/use-outside-alerter";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/stores/sidebar-store";
import type { UserInfo } from "@/types/auth-user";
import type { SidebarData } from "../nav-item";
import { RenderItems } from "./sidebar-render-items";

interface SidebarProps {
	sidebarRoutes: SidebarData;
	userData?: UserInfo | undefined;
	className?: string;
}

const PageSidebarComponent: FC<SidebarProps> = ({
	sidebarRoutes,
	className,
}) => {
	const sideRef = useRef<HTMLDivElement | null>(null);
	const sidebarStore = useSidebar();
	const { isMobile } = useDeviceWidth();

	useOutsideAlerter({
		ref: sideRef,
		handler: () => {
			if (isMobile) sidebarStore?.setIsOpen(false);
		},
	});

	return (
		<div
			ref={sideRef}
			className={cn(
				"no-scrollbar fixed inset-0 z-50 h-screen max-h-screen w-full min-w-64 max-w-72 overflow-y-auto bg-slate-900 pb-5 text-white duration-200 lg:relative",
				className,
				{
					"-ml-72": !sidebarStore?.isOpen,
					"-ml-0": sidebarStore?.isOpen,
				},
			)}
		>
			<main className="px-4">
				<RenderItems sidebarRoutes={sidebarRoutes} />
			</main>
		</div>
	);
};

export const PageSidebar = memo(PageSidebarComponent);
