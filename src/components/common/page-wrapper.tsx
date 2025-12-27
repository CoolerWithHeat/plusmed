import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}
export default function PageWrapper({ children, className }: PageWrapperProps) {
  return <div className={cn("py-8", className)}>{children}</div>;
}
