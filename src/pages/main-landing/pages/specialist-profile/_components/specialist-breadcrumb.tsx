import { MoveRight } from "lucide-react";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components";

const BreadcrumbDoctors = () => {
	return (
		<div className="container px-12 py-2">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href="/">Bosh sahifa</BreadcrumbLink>
					</BreadcrumbItem>
					<MoveRight size={12} />
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href="/specialists">Urolog</BreadcrumbLink>
					</BreadcrumbItem>
					<MoveRight size={12} />
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href="#">Dr. Azamat Kadir</BreadcrumbLink>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
		</div>
	);
};

export default BreadcrumbDoctors;
