import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

interface BreadcrumbItem {
	label: string;
	href?: string;
}

interface SpecialistBreadcrumbProps {
	items?: BreadcrumbItem[];
}

const defaultItems: BreadcrumbItem[] = [
	{ label: "Bosh sahifa", href: "/" },
	{ label: "Urolog", href: "/specialists/urolog" },
	{ label: "Dr. Azamat Kadir" },
];

export default function SpecialistBreadcrumb({
	items = defaultItems,
}: SpecialistBreadcrumbProps) {
	return (
		<nav aria-label="breadcrumb" className="p-6">
			<ol className="container flex items-center gap-3 flex-wrap">
				{items.map((item, index) => (
					<li key={index} className="flex items-center gap-3">
						{item.href ? (
							<Link
								to={item.href}
								className="text-[#000D24] font-montserrat text-sm font-medium hover:underline"
							>
								{item.label}
							</Link>
						) : (
							<span className="text-[#000D24] font-montserrat text-sm font-medium">
								{item.label}
							</span>
						)}
						{index < items.length - 1 && (
							<MoveRight className="w-4 h-4 text-[#000D24]" />
						)}
					</li>
				))}
			</ol>
		</nav>
	);
}
