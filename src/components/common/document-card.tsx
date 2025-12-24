import type { IDocument } from "@/services/documents";
import { memo, useCallback, useRef } from "react";
import { Card } from "../ui/card";

export const DocumentCard = memo(({ document }: { document: IDocument }) => {
    const cardRef = useRef<HTMLDivElement | null>(null)

    const onMouseDown = useCallback(() => {
        cardRef.current?.classList.replace(
            "cursor-grab",
            "cursor-grabbing"
        );
    }, []);

    const onMouseUp = useCallback(() => {
        cardRef.current?.classList.replace(
            "cursor-grabbing",
            "cursor-grab"
        );
    }, []);


    return (
        <Card
            ref={cardRef}
            onMouseDown={onMouseDown}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            className="w-full flex flex-col space-y-1 p-3 gap-3 select-none cursor-grab"
        >
            <div className="w-25 h-25 rounded-md overflow-hidden">
                <img src={document.imageThumbnailUrl} alt={document.documentName} loading="lazy" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-sm font-semibold capitalize line-clamp-1" title={document.documentName}>{document.documentName}</h3>
        </Card>
    )
})