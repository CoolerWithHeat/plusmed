import { AxiosError } from "axios";
import { CarouselItem } from "@/components";
import { AutoInfiniteCarousel } from "@/components/common/auto-infinite-carousel";
import { DocumentCard } from "@/components/common/document-card";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { FullScreenLoader } from "@/components/loader";
import { DocumentsApi } from "@/services/documents";

const { useFetchAllDocumentsByDoctor } = new DocumentsApi();

export const Documents = ({ doctorId }: { doctorId: string }) => {
	const { data, isLoading, error } = useFetchAllDocumentsByDoctor({
		doctorId: +doctorId,
	});
	console.log(doctorId);

	if (isLoading) {
		return <FullScreenLoader />;
	}

	if (!data?.total) {
		return (
			<EmptyPlaceholder>
				<EmptyPlaceholder.Title>
					Hech qanday xujjat topilmadi.
				</EmptyPlaceholder.Title>
				<EmptyPlaceholder.Description>
					Ushbu doktorning hozirda hech qanday hujjati mavjud emas.
				</EmptyPlaceholder.Description>
			</EmptyPlaceholder>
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
						<DocumentCard document={document} />
					</CarouselItem>
				))}
			</AutoInfiniteCarousel>
		</div>
	);
};
