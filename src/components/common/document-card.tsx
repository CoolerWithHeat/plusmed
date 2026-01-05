import { memo, useCallback, useRef } from "react";
import type { IDocument } from "@/services/documents";
import { Card } from "../ui/card";

export const DocumentCard = memo(({ document }: { document: IDocument }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const onMouseDown = useCallback(() => {
    cardRef.current?.classList.replace("cursor-grab", "cursor-grabbing");
  }, []);

  const onMouseUp = useCallback(() => {
    cardRef.current?.classList.replace("cursor-grabbing", "cursor-grab");
  }, []);

  return (
    <Card
      ref={cardRef}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      className="w-full flex flex-col items-center space-y-1 p-3 gap-3 select-none cursor-grab"
    >
      <div className="w-20 h-20 rounded-md overflow-hidden">
        <img
          src={document.imageThumbnailUrl}
          alt={document.documentName}
          loading="lazy"
          className="w-full h-full object-fill"
        />
      </div>
      <h3
        className="inline-block text-sm font-semibold capitalize line-clamp-1 text-center"
        title={document.documentName}
      >
        {document.documentName}
      </h3>
    </Card>
  );
});
