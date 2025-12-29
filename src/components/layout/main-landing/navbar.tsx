import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MenuIcon from "@/components/icons/menu";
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
import { cn } from "@/lib/utils";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { useAuthStore } from "@/stores/auth-store";
import { Logo } from "../../common/logo";
import { Button } from "../../ui/button";
import { LanguageSelector } from "../language-selector";
import { UserMenu } from "../main-dashboard/user-menu";

const { getUserInfo } = new TempRegisteredUserStorage();

interface RouteProps {
  href: string;
  label: string;
  idx?: string;
}

export const Navbar = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const {
    auth: { isAuthenticated },
  } = useAuthStore();
  const user = getUserInfo();
  const location = useLocation();
  const isLoggedIn = isAuthenticated && user;
  const [activeIndex, setActiveIndex] = useState<{
    activetedIdx: string;
    pointerActivatedIdx: string | null;
  }>({ activetedIdx: "", pointerActivatedIdx: null });
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const routeList: RouteProps[] = [
    {
      href: "/",
      label: t("navigationLinks.home"),
    },
    {
      href: "/specialists",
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

  function handleSignUp() {
    setIsOpen(false);
    navigate("/auth/sign-up");
  }

  function handleSignIn() {
    setIsOpen(false);
    navigate("/auth/login");
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveIndex((prev) => {
      if (prev.activetedIdx === location.pathname) return prev;

      return {
        activetedIdx: location.pathname,
        pointerActivatedIdx: null,
      };
    });
  }, [location.pathname]);


  return (
    <header className="w-full bg-background dark:border-b-slate-700 dark:bg-background">
      <NavigationMenu className="mx-auto">
        <NavigationMenuList className="container h-14 w-screen flex justify-between mx-auto">
          <NavigationMenuItem className="font-bold flex">
            <Link to="/">
              <Logo />
            </Link>
          </NavigationMenuItem>

          <span className="flex xl:hidden gap-4 items-center">
            <LanguageSelector className="justify-end" />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger className="px-2">
                <MenuIcon className="fill-foreground stroke-foreground" />
              </SheetTrigger>
              <SheetContent side={"left"} className="w-11/12 lg:w-3/12">
                <SheetHeader>
                  <Logo />
                </SheetHeader>
                <nav className="flex flex-col justify-center items-center gap-6 mt-4">
                  {routeList.map(({ href, label }: RouteProps, i) => (
                    <Link
                      rel="noreferrer noopener"
                      to={href}
                      key={i}
                      className={`text-xl font-sans font-medium ${buttonVariants(
                        {
                          variant: "ghost",
                        }
                      )}`}
                      onClick={() => setIsOpen(false)}
                    >
                      {label}
                    </Link>
                  ))}
                  <div className="flex flex-col gap-4 w-full px-4 mt-6">
                    {isLoggedIn ? (
                      <div className="flex justify-center">
                        <UserMenu />
                      </div>
                    ) : (
                      <>
                        <Button
                          variant="ghost"
                          className="font-semibold w-max-content mx-auto font-sans text-lg"
                          onClick={handleSignUp}
                        >
                          {t("actions.sign-up")}
                        </Button>
                        <Button
                          className="w-max-content mx-auto font-sans text-lg"
                          onClick={handleSignIn}
                        >
                          {t("actions.login")}
                        </Button>
                      </>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </span>

          <nav className="hidden xl:flex gap-2">
            {routeList.map((route: RouteProps) => (
              <motion.div
                key={route.label}
                className="relative"
                onPointerEnter={() =>
                  setActiveIndex((prev) => ({
                    ...prev,
                    pointerActivatedIdx: route.href,
                  }))
                }
                onPointerLeave={() =>
                  setActiveIndex((prev) => ({
                    ...prev,
                    pointerActivatedIdx: null,
                  }))
                }
              >
                <Link
                  to={route.href}
                  onClick={() =>
                    setActiveIndex((prev) => ({
                      ...prev,
                      activetedIdx: route.href,
                    }))
                  }
                  className={cn(
                    "relative px-4 py-1 text-sm font-semibold block dark:text-white ",
                    activeIndex.activetedIdx === route.href &&
                    "text-white hover:text-white",
                    activeIndex.pointerActivatedIdx && "text-black "
                  )}
                >
                  <span className="relative z-20 inline-block">
                    {route.label}
                  </span>

                  {(activeIndex.activetedIdx === route.href ||
                    activeIndex.pointerActivatedIdx === route.href) && (
                      <motion.div
                        layoutId="active"
                        className={cn(
                          "absolute inset-[-4px] rounded-md text-white",
                          activeIndex.activetedIdx === route.href
                            ? "bg-primary "
                            : "bg-[hsl(0,0%,93%)]",
                          "dark:bg-[hsl(0,0%,14%)]"
                        )}
                        style={{ zIndex: 10 }}
                        transition={{
                          type: "spring",
                          stiffness: 153,
                          damping: 28,
                        }}
                      />
                    )}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="hidden xl:flex gap-2 items-center">
            <LanguageSelector className="justify-end" />
            {isLoggedIn ? (
              <UserMenu />
            ) : (
              <>
                <Button
                  variant="ghost"
                  className="font-semibold"
                  onClick={() => navigate("/auth/sign-up")}
                >
                  {t("actions.sign-up")}
                </Button>
                <Button onClick={() => navigate("/auth/login")}>
                  {t("actions.login")}
                </Button>
              </>
            )}
          </div>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
};
