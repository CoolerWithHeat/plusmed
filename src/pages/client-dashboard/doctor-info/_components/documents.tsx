import { CarouselItem } from "@/components";
import { AutoInfiniteCarousel } from "@/components/common/auto-infinite-carousel";
import { DocumentCard } from "@/components/common/document-card";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { FullScreenLoader } from "@/components/loader";
import { DocumentPreviewDialog } from "@/pages/client-dashboard/documents/_components/doc-view-drawer";
import { DocumentsApi } from "@/services/documents";
import { AxiosError } from "axios";

const { useFetchAllDocumentsByDoctor } = new DocumentsApi();

export const Documents = ({ doctorId }: { doctorId: string }) => {
	const { data, isLoading, error } = useFetchAllDocumentsByDoctor({
		doctorId: +doctorId,
	});

	if (isLoading) {
		return <FullScreenLoader />;
	}

	if (!data?.total) {
		return (
			<div className="px-6">
				<EmptyPlaceholder className="h-0 py-20">
					<EmptyPlaceholder.Title className="font-semibold">
						Hech qanday xujjat topilmadi.
					</EmptyPlaceholder.Title>
					<EmptyPlaceholder.Description>
						Ushbu doktorning hozirda hech qanday hujjati mavjud emas.
					</EmptyPlaceholder.Description>
				</EmptyPlaceholder>
			</div>
		);
	}

	if (error instanceof AxiosError) {
		throw new Error(error.response?.data?.message || "An error occurred");
	}
	return (
		<div className="px-8">
			<h3 className="text-xl font-bold font-montserrat">My documents</h3>
			<AutoInfiniteCarousel
				dataLength={data?.total}
				className={{ content: "py-5" }}
			>
				{data?.documents?.map((document) => (
					<CarouselItem
						key={document.documentName}
						className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6"
					>
						<DocumentPreviewDialog
							document={document}
							trigger={<DocumentCard document={document} />}
						/>
					</CarouselItem>
				))}
			</AutoInfiniteCarousel>
		</div>
	);
};
