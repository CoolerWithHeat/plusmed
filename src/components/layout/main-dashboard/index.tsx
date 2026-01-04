import { useAuthStore } from "../../../stores/auth-store";
import GetDoctorCalls from "../../common/call-specialities/get-calls";
import Header from "./header";
import { PageSidebar } from "./page-sidebar";

interface DashboardLayoutProps {
	children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
	const {
		auth: { user },
	} = useAuthStore();

	return (
		<div className="flex bg-accent h-screen overflow-hidden">
			<div className="m-1">
				<PageSidebar />
			</div>
			{user?.role === "doctor" && <GetDoctorCalls />}
			<div className="flex flex-col flex-1 min-w-0">
				<Header />
				<div className="mx-1.5 flex-1 overflow-y-auto overflow-x-hidden px-1 py-2">
					{children}
				</div>
			</div>
		</div>
	);
}
