import type { ReactNode } from "react";

interface PageWrapperProps {
	children: ReactNode;
	className?: string;
}
export default function PageWrapper({ children }: PageWrapperProps) {
	return <div>{children}</div>;
}
