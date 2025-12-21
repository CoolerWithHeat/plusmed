import { type ReactNode } from "react";

interface PageWrapperProps {
	children: ReactNode;
	className?: string;
}
export default function PageWrapper({ children }: PageWrapperProps) {
	
	return <div className="py-2">{children}</div>;
}
