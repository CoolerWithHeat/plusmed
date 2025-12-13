import { X } from "lucide-react";
import { type FC, memo, useRef } from "react";
import { Logo } from "@/components/common/logo";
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
				"no-scrollbar fixed inset-0 z-50 h-screen max-h-screen w-full min-w-64 max-w-72 border rounded-lg overflow-y-auto bg-background pb-5 text-white duration-200 lg:relative",
				className,
				{
					"-ml-72": !sidebarStore?.isOpen,
					"-ml-0": sidebarStore?.isOpen,
				},
			)}
		>
			<div className="flex items-center justify-start px-6 py-5">
				<Logo />
				<div className="flex w-full items-center justify-between gap-5 text-gray-400">
					<div>
						<button type="button" onClick={sidebarStore?.onClose}>
							<X />
						</button>
					</div>
				</div>
			</div>
			<main className="px-4">
				<RenderItems sidebarRoutes={sidebarRoutes} />
			</main>
		</div>
	);
};

export const PageSidebar = memo(PageSidebarComponent);
