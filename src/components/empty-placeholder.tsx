import type * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type EmptyPlaceholderProps = React.HTMLAttributes<HTMLDivElement>;

export function EmptyPlaceholder({
  className,
  children,
  ...props
}: EmptyPlaceholderProps) {
  return (
    <div
      className={cn(
        "fade-in-50 flex animate-in h-[calc(100vh-320px)] flex-col items-center justify-center rounded-md border border-dashed p-8 text-center bg-background",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center text-center h-full">
        {children}
      </div>
    </div>
  );
}

interface EmptyPlaceholderIconProps
  extends Partial<React.HTMLAttributes<HTMLDivElement>> {
  ref?: React.Ref<SVGSVGElement>;
  icon: React.ReactNode;
}

EmptyPlaceholder.Icon = function EmptyPlaceHolderIcon({
  className,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ref,
  icon,
  ...props
}: EmptyPlaceholderIconProps) {
  return (
    <div
      {...props}
      className={cn(
        "flex h-16 w-16 items-center justify-center rounded-full border z-20",
        className
      )}
    >
      {icon}
    </div>
  );
};

type EmptyPlacholderTitleProps = React.HTMLAttributes<HTMLHeadingElement>;

EmptyPlaceholder.Title = function EmptyPlaceholderTitle({
  className,
  ...props
}: EmptyPlacholderTitleProps) {
  return (
    <h2
      className={cn("mt-6 font-medium lg:text-lg text-base", className)}
      {...props}
    />
  );
};

type EmptyPlacholderDescriptionProps =
  React.HTMLAttributes<HTMLParagraphElement>;

EmptyPlaceholder.Description = function EmptyPlaceholderDescription({
  className,
  ...props
}: EmptyPlacholderDescriptionProps) {
  return (
    <p
      className={cn(
        "mt-2 mb-2 text-center font-normal text-muted-foreground text-sm lg:text-base leading-6",
        className
      )}
      {...props}
    />
  );
};

type EmptyPlaceholderBtnProps = React.HTMLAttributes<HTMLButtonElement>;

EmptyPlaceholder.Btn = function EmptyPlaceholderBtn({
  children,
  ...rest
}: EmptyPlaceholderBtnProps) {
  return <Button {...rest}>{children}</Button>;
};
