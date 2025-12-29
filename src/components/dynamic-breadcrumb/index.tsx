import { HomeIcon, MoreHorizontal, X } from "lucide-react";
import { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { useDeviceWidth } from "@/hooks/use-device-width";
import { cn } from "@/lib/utils";
import { EllipsesText } from "../ellipses";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import { Button } from "../ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "../ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

type BreadcrumbItemOptionsProps = Omit<React.HTMLProps<HTMLLIElement>, "ref">;

export type BreadcrumbItemProps = {
  readonly title: string;
  readonly link: string;
  readonly itemOptions?: BreadcrumbItemOptionsProps;
  readonly subItems?: BreadcrumbItemProps[];
};

export function DynamicBreadcrumbs({
  items,
  className,
  limitSubItems = 3,
  itemsDisabled,
}: {
  items: BreadcrumbItemProps[];
  className?: string;
  limitSubItems?: number;
  itemsDisabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [drawerItems, setDrawerItems] = useState<BreadcrumbItemProps[]>([]);
  const navigate = useNavigate();
  const { isMobile } = useDeviceWidth();
  const { t } = useTranslation();

  const handleItemClick = (link: string, disabled?: boolean) => {
    if (disabled || itemsDisabled) return;
    navigate(link);
  };

  const handleMoreClick = (subItems: BreadcrumbItemProps[]) => {
    if (itemsDisabled) return;

    setDrawerItems(subItems);
    setOpen(true);
  };

  const renderSubItemsDropdown = (subItems: BreadcrumbItemProps[]) => (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      {isMobile ? (
        <Button
          variant="ghost"
          onClick={() => handleMoreClick(subItems)}
          size="icon"
          disabled={itemsDisabled}
          className="size-7 rounded"
        >
          <MoreHorizontal className="mx-2 h-4 w-4 cursor-pointer" />
          <span className="sr-only">{t("common.openMenu")}</span>
        </Button>
      ) : (
        <DropdownMenuTrigger
          className="flex items-center gap-1"
          aria-label="Toggle menu"
          disabled={itemsDisabled}
        >
          <BreadcrumbEllipsis className="h-4 w-4" />
        </DropdownMenuTrigger>
      )}

      {!isMobile && (
        <DropdownMenuContent>
          {subItems.map((subItem, subIndex) => (
            <DropdownMenuItem
              key={subItem.title + subIndex}
              onClick={() => handleItemClick(subItem.link)}
              className={cn(
                "px-2 py-1 hover:bg-muted",
                subItem.itemOptions?.className
              )}
              disabled={subItem.itemOptions?.disabled}
            >
              {subItem.title}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );

  return (
    <>
      <Breadcrumb className={className}>
        <BreadcrumbList>
          <BreadcrumbItem>
            <span onClick={() => handleItemClick("/dashboard/general")}>
              <HomeIcon className="mr-1 h-5 w-5" />
            </span>
          </BreadcrumbItem>

          {items.map((item, index) => (
            <Fragment key={item.title + index}>
              <BreadcrumbSeparator />
              {index === items.length - 1 ? (
                <BreadcrumbItem {...item.itemOptions}>
                  <EllipsesText
                    align="center"
                    className="w-max max-w-xs rounded-md bg-secondary font-medium text-muted-foreground"
                    side="bottom"
                    name={item.title}
                  />
                </BreadcrumbItem>
              ) : (
                <BreadcrumbItem onClick={() => handleItemClick(item.link)}>
                  <EllipsesText
                    align="center"
                    side="bottom"
                    name={item.title}
                    className="text-muted-foreground"
                  />
                </BreadcrumbItem>
              )}

              {item.subItems?.length && (
                <BreadcrumbItem>
                  {item.subItems.length > limitSubItems
                    ? renderSubItemsDropdown(item.subItems)
                    : item.subItems.map((subItem, subIndex) => (
                        <Fragment key={subItem.title + subIndex}>
                          <BreadcrumbSeparator />
                          <BreadcrumbItem
                            onClick={() => handleItemClick(subItem.link)}
                          >
                            <EllipsesText
                              className="text-muted-foreground"
                              align="center"
                              side="bottom"
                              name={subItem.title}
                            />
                          </BreadcrumbItem>
                        </Fragment>
                      ))}
                </BreadcrumbItem>
              )}
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>

      {isMobile && (
        <BreadcrumbDrawer
          open={open}
          setOpen={setOpen}
          items={drawerItems}
          itemsDisabled={itemsDisabled}
        />
      )}
    </>
  );
}

interface BreadcrumbDrawerProps {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  open: boolean;
  items: BreadcrumbItemProps[];
  itemsDisabled?: boolean;
}
function BreadcrumbDrawer({
  items,
  open,
  setOpen,
  itemsDisabled,
}: BreadcrumbDrawerProps) {
  const { t } = useTranslation();

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent className="h-[calc(100%-400px)] w-full">
        <DrawerHeader>
          <DrawerTitle>{t("common.navigationMenu")}</DrawerTitle>
          <DrawerDescription>
            {t("common.navigationDescription")}
          </DrawerDescription>
          <DrawerClose className="absolute top-4 right-4" asChild>
            <Button size="icon" className="size-7 rounded-full" variant="ghost">
              <X className="h-5 w-5" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <div className="flex h-full flex-col items-start gap-3 overflow-y-auto px-5 py-2">
          {items.map((item, index) => (
            <div key={index}>
              <Link
                aria-disabled={item.itemOptions?.disabled || itemsDisabled}
                to={item?.itemOptions?.disabled ? "#" : item.link}
                className={cn(
                  "w-full rounded-md px-2 py-1 font-medium text-muted-foreground text-sm underline hover:bg-muted",
                  item.itemOptions?.className,
                  item.itemOptions?.disabled ||
                    (itemsDisabled && "cursor-not-allowed opacity-50")
                )}
              >
                {item.title}
              </Link>
            </div>
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
