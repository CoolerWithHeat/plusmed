import { PanelLeftIcon, PanelRightIcon } from "lucide-react";
import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/stores/sidebar-store";
import { LanguageSelector } from "../language-selector";

const Header: FC = () => {
	const sidebarStore = useSidebar();
	return (
		<header className="flex py-3 flex-wrap items-center justify-between gap-3 bg-background px-3 shadow-sm m-1.5 rounded-xl">
			<div className="flex items-center gap-4">
				{sidebarStore?.isOpen ? (
					<Button
						variant="outline"
						size="icon"
						className="size-9 cursor-pointer"
						onClick={sidebarStore.toggleOpen}
					>
						<PanelLeftIcon className="size-5" />
					</Button>
				) : (
					<Button
						onClick={sidebarStore.toggleOpen}
						variant="outline"
						size="icon"
						className="size-9 cursor-pointer"
					>
						<PanelRightIcon className="size-5" />
					</Button>
				)}
			</div>

			<div className="flex items-center gap-3">
				<div className="block responsive-mobile:hidden">
					<LanguageSelector />
				</div>
			</div>
		</header>
	);
};

export default Header;
