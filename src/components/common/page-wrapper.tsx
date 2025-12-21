import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

interface PageWrapperProps {
	children: ReactNode;
	className?: string;
}
export default function PageWrapper({ children }: PageWrapperProps) {
	const { pathname } = useLocation();
	console.log(pathname);
	

	useEffect(() => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	}, [pathname]);

	return <div className="py-2">{children}</div>;
}
