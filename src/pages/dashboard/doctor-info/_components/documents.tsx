import { Card, CarouselItem } from "@/components";
import { AutoInfiniteCarousel } from "@/components/common/auto-infinite-carousel";
import { DocumentCard } from "@/components/common/document-card";
import { DocumentsApi } from "@/services/documents";
import { AxiosError } from "axios";
import { FileXCorner } from "lucide-react";
// import { lazy } from "react";

const { useFetchAllDocumentsByDoctor } = new DocumentsApi()

// const GlobalPdfViewer = lazy(() => import("@/components/pdf-viewer/index.tsx"))

export const Documents = ({ doctorId }: { doctorId: string }) => {
    const { data, isLoading, error } = useFetchAllDocumentsByDoctor({ doctor_id: Number(doctorId) });

    if (isLoading) {
        return (
            <div>Loading...</div>
        )
    }

    if (!data?.total) {
        return (
            <Card className="flex flex-col items-center justify-center">
                <FileXCorner className="text-primary size-5" />
                <p className="text-gray-500 text-sm">Hech qanday xujjat topilmadi.</p>
            </Card>
        )
    }

    if (error instanceof AxiosError) {
        throw new Error(error.response?.data?.message || "An error occurred");
    }

    return (
        <div className="px-8">
            <h3 className="text-xl font-bold font-montserrat">My documents</h3>
            <AutoInfiniteCarousel dataLength={data?.total} className={{ content: "py-5" }}>
                {
                    data?.documents?.map(document => (
                        <CarouselItem key={document.documentName} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6">
                            <DocumentCard document={document} />
                        </CarouselItem>
                    ))
                }
            </AutoInfiniteCarousel>
        </div>
    )
}