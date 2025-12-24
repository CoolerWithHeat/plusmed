import PageWrapper from "@/components/common/page-wrapper";
import { PaymentService } from "@/services/_authenticated/payments";

const { useGetPayments } = new PaymentService();
export default function PaymentHistoryPage() {
	const { data } = useGetPayments({
		offset: "20",
		page: "1",
	});

	console.log(data);

	return (
		<PageWrapper className="flex items-center justify-center h-96">
			<h1 className="text-2xl font-semibold text-gray-600">Payment History</h1>
		</PageWrapper>
	);
}
