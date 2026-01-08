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

	const specialtyCode = selectedDoctor?.specialityCodes?.[0] || "";
	const specialtyName = selectedDoctor?.speciality?.[0] || "Mutaxassislar";

	const specialistsLink = specialtyCode
		? `/specialists?profession=${specialtyCode}`
		: "/specialists";

	return (
		<div className="">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href="/">Bosh sahifa</BreadcrumbLink>
					</BreadcrumbItem>
					<MoveRight size={12} />
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href={specialistsLink}>{specialtyName}</BreadcrumbLink>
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
