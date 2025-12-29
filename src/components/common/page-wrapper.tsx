import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}
export default function PageWrapper({ children, className }: PageWrapperProps) {
  // Don't change initial padding to avoid layout shift @everyone 
  return <div className={cn(className, 'py-14')}>{children}</div>;
}
