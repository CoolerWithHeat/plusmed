import { Outlet } from "react-router-dom";
import ScrollToTop from "../scroll-to-top";
import Footer from "./footer";
import { Navbar } from "./navbar";

export default function MainLandingLayout() {
	return (
		<div className="overflow-hidden">
			<Navbar />
			<Outlet />
			<Footer />
			<ScrollToTop />
		</div>
	);
}
