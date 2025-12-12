import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageWrapperProps {
	children: ReactNode;
	className?: string;
}
// TODO: Added dynamic height
export default function PageWrapper({ children, className }: PageWrapperProps) {
	return <div className={cn("py-10", className)}>{children}</div>;
}
