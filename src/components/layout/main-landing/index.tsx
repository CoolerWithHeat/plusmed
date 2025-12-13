import { Outlet } from "react-router-dom";
import Footer from "./footer";
import { Navbar } from "./navbar";
import ScrollToTop from "../slowly-animation";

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
