import { MoveRight, Search } from "lucide-react";
import { ExpertCard } from "@/components/common/experts-card";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components/ui/breadcrumb";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { experts } from "@/mock-data";

const Specialists = () => {
	return (
		<div>
			<div className="mx-6 ">
				<div className="*:my-6">
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/">Bosh sahifa</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/all-specialists">Shifokorlar</BreadcrumbLink>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>

					<h1 className="text-sm text-foreground">Barcha mutaxasislar</h1>
				</div>
				<InputGroup>
					<InputGroupInput placeholder="Search..." />
					<InputGroupAddon>
						<Search />
					</InputGroupAddon>
				</InputGroup>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2  m-4 lg:grid-cols-3  gap-4 md:gap-6">
				{experts.map((expert) => (
					<ExpertCard
						className="border border-[rgba(0, 13, 36, 0.1)]"
						key={expert.id}
						{...expert}
						actions={{
							onChat: (id) => console.log("Chat:", id),
							onCall: (id) => console.log("Call:", id),
						}}
					/>
				))}
			</div>
		</div>
	);
};

export default Specialists;
