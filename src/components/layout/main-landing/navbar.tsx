import { Link } from "@radix-ui/react-navigation-menu";
import { motion } from "framer-motion";
import { TextAlignJustify } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTrigger,
} from "@/components/ui/sheet";
import { buttonVariants } from "@/lib/helpers/button-variants";
import { Logo } from "../../common/logo";
import { Button } from "../../ui/button";
import { LanguageSelector } from "../language-selector";

interface RouteProps {
	href: string;
	label: string;
}

export const Navbar = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();
	const [activeIndex, setActiveIndex] = useState<number | null>(null);
	const [isOpen, setIsOpen] = useState<boolean>(false);

	const routeList: RouteProps[] = [
		{
			href: "/",
			label: t("navigationLinks.home"),
		},
		{
			href: "/doctors",
			label: t("navigationLinks.doctors"),
		},
		{
			href: "/pharmacies",
			label: t("navigationLinks.pharmacies"),
		},
		{
			href: "/clinics",
			label: t("navigationLinks.clinics"),
		},
		{
			href: "/medicines",
			label: t("navigationLinks.medicines"),
		},
		{
			href: "/news",
			label: t("navigationLinks.news"),
		},
	];

	return (
		<header className="w-full bg-background dark:border-b-slate-700 dark:bg-background">
			<NavigationMenu className="mx-auto">
				<NavigationMenuList className="container h-14 w-screen flex justify-between mx-auto">
					<NavigationMenuItem className="font-bold flex">
						<Link href="/">
							<Logo />
						</Link>
					</NavigationMenuItem>

					<span className="flex xl:hidden">
						<Sheet open={isOpen} onOpenChange={setIsOpen}>
							<SheetTrigger className="px-2">
								<TextAlignJustify
									className="flex xl:hidden h-5 w-5"
									onClick={() => setIsOpen(true)}
								>
									<span className="sr-only">Menu Icon</span>
								</TextAlignJustify>
							</SheetTrigger>

							<SheetContent side={"left"}>
								<SheetHeader>
									<Logo />
								</SheetHeader>
								<nav className="flex flex-col justify-center items-center gap-10 mt-4">
									{routeList.map(({ href, label }: RouteProps, i) => (
										<Link
											rel="noreferrer noopener"
											href={href}
											key={i}
											className={`text-xl ${buttonVariants({
												variant: "ghost",
											})}`}
										>
											{label}
										</Link>
									))}
								</nav>
							</SheetContent>
						</Sheet>
					</span>

					<nav
						className="hidden md:flex gap-2"
						onPointerLeave={() => setActiveIndex(null)}
					>
						{routeList.map((route: RouteProps, idx) => (
							<motion.div key={route.label}>
								<a
									href={route.href}
									onPointerEnter={() => setActiveIndex(idx)}
									onClick={() => setActiveIndex(idx)}
									className="relative px-4 py-3 text-sm z-20 text-foreground"
								>
									{activeIndex === idx && (
										<motion.div
											layoutId="active"
											className="absolute inset-0 -z-10 rounded-lg bg-[hsl(0,0%,93%)]"
											transition={{
												type: "spring",
												stiffness: 153,
												damping: 28,
											}}
										/>
									)}
									<span className=" z-20">{route.label}</span>
								</a>
							</motion.div>
						))}
					</nav>
					<div className="hidden xl:flex gap-2">
						<LanguageSelector />
						<Button variant="ghost">{t("actions.sign-up")}</Button>
						<Button onClick={() => navigate('/auth/login')}>{t("actions.login")}</Button>
					</div>
				</NavigationMenuList>
			</NavigationMenu>
		</header>
	);
};