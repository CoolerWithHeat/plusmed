import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTrigger
} from "@/components/ui/sheet";
import { useState } from "react";

import { buttonVariants } from "@/lib/helpers/button-variants";
import { Link } from "@radix-ui/react-navigation-menu";
import { TextAlignJustify } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Logo } from "../../common/logo";
import { Button } from "../../ui/button";
import { LanguageSelector } from "../language-selector";


interface RouteProps {
    href: string;
    label: string
}

export const Navbar = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    
    const routeList: RouteProps[] = [
        {
            href: '/', 
            label: t("navigationLinks.home")
        },
        {
            href: '/doctors', 
            label: t("navigationLinks.doctors")
        },
        {
            href: '/pharmacies', 
            label: t("navigationLinks.pharmacies")
        },
        {
            href: '/clinics', 
            label: t("navigationLinks.clinics")
        },
        {
            href: '/medicines', 
            label: t("navigationLinks.medicines")
        },
        {
            href: '/news', 
            label: t("navigationLinks.news")
        }
    ]

    return (
        <header className="sticky top-0 z-40 w-full bg-white dark:border-b-slate-700 dark:bg-background">
            <NavigationMenu className="mx-auto">
                <NavigationMenuList className="container h-14 px-4 w-screen flex justify-between ">
                    <NavigationMenuItem className="font-bold flex">
                        <Link
                            href="/"
                        >
                            <Logo />
                        </Link>
                    </NavigationMenuItem>

                    <span className="flex md:hidden">
                        <Sheet
                            open={isOpen}
                            onOpenChange={setIsOpen}
                        >
                            <SheetTrigger className="px-2">
                                <TextAlignJustify
                                    className="flex md:hidden h-5 w-5"
                                    onClick={() => setIsOpen(true)}
                                >
                                    <span className="sr-only">Menu Icon</span>
                                </TextAlignJustify>
                            </SheetTrigger>

                            <SheetContent side={"left"}>
                                <SheetHeader>
                                    <Logo />
                                </SheetHeader>
                                <nav className="flex flex-col justify-center items-center gap-2 mt-4">
                                    {routeList.map(({ href, label }: RouteProps) => (
                                        <a
                                            rel="noreferrer noopener"
                                            key={label}
                                            href={href}
                                            onClick={() => setIsOpen(false)}
                                            className={buttonVariants({ variant: "secondary" })}
                                        >
                                            {label}
                                        </a>
                                    ))}
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </span>

                    <nav className="hidden md:flex gap-2">
                        {routeList.map((route: RouteProps, i) => (
                            <a
                                rel="noreferrer noopener"
                                href={route.href}
                                key={i}
                                className={`text-[17px] ${buttonVariants({
                                    variant: "ghost",
                                })}`}
                            >
                                {route.label}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden md:flex gap-2">
                        <LanguageSelector />
                        <Button variant='ghost'>
                            {t("actions.sign-up")}
                        </Button>
                        <Button>
                            {t("actions.login")}
                        </Button>
                    </div>
                </NavigationMenuList>
            </NavigationMenu>
        </header>
    );
};