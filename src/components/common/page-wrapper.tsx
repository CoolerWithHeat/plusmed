import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface PageWrapperProps {
	children: ReactNode;
	className?: string;
}
export default function PageWrapper({ children, className }: PageWrapperProps) {
	return <div className={cn(className)}>{children}</div>;
}
