import { Outlet } from "react-router-dom";
import Footer from "./footer";
import { Navbar } from "./navbar";

export default function MainLandingLayout() {
	return (
		<div>
			<Navbar />
			<Outlet />
			<Footer />
		</div>
	);
}
