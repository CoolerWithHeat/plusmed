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

	// Get the specialty code to preserve the filter in the breadcrumb
	const specialtyCode = selectedDoctor?.specialityCodes?.[0] || "";
	const specialtyName = selectedDoctor?.speciality?.[0] || "Mutaxassislar";
	
	// Build the specialists link with the profession query parameter
	const specialistsLink = specialtyCode 
		? `/specialists?profession=${specialtyCode}`
		: "/specialists";

	return (
		<div className="container  px-12 py-2">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href="/">Bosh sahifa</BreadcrumbLink>
					</BreadcrumbItem>
					<MoveRight size={12} />
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href={specialistsLink}>
							{specialtyName}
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
