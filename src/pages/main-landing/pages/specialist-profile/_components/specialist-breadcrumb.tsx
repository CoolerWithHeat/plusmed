import { MoveRight } from "lucide-react";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components";
import { useDoctorStore } from "../_store/doctor-store";

const BreadcrumbDoctors = () => {
	const { selectedDoctor } = useDoctorStore();
	
	return (
		<div className="container px-12 py-2">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href="/">Bosh sahifa</BreadcrumbLink>
					</BreadcrumbItem>
					<MoveRight size={12} />
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href="/specialists">
							{selectedDoctor?.speciality?.[0] || "Urolog"}
						</BreadcrumbLink>
					</BreadcrumbItem>
					<MoveRight size={12} />
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href="#">
							{selectedDoctor?.fullName || "..."}
						</BreadcrumbLink>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
		</div>
	);
};

export default BreadcrumbDoctors;
