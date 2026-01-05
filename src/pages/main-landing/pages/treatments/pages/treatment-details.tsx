import PageWrapper from "@/components/common/page-wrapper";
import { H2 } from "@/components/typography";

export default function TreatmentDetails() {
	return (
		<PageWrapper className="py-10">
			<div className="container mx-auto">
				<H2 className="text-2xl font-bold mb-4 border-none">Treatment Details</H2>
				<p>This is the treatment details page.</p>
			</div>
		</PageWrapper>
	);
}
