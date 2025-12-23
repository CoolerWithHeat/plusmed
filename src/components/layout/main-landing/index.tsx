import { useRef } from "react";
import { Outlet } from "react-router-dom";
import LoadingBar, { type LoadingBarRef } from "react-top-loading-bar";
import ScrollToTop from "../scroll-to-top";
import Footer from "./footer";
import { Navbar } from "./navbar";

export default function MainLandingLayout() {
	const ref = useRef<LoadingBarRef>(null);

	return (
		<>
			<LoadingBar color="#f11946" ref={ref} shadow={false} />
			<div className="overflow-hidden">
				<Navbar />
				<Outlet />
				<Footer />
				<ScrollToTop />
			</div>
		</>
	);
}
