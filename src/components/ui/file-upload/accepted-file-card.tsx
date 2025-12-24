import { Trash2 } from "lucide-react"
import { Button } from "../button"
import { FileIcon } from "./file-icon"
import { useFormatBytes } from "@/hooks/use-format-bytes"
import { Card } from "../card";

export interface IFile {
    mimeType: string;
    fileName: string;
    byte: number;
    fileUrl: string
}

export const AcceptedFileCard = ({file} : {file: File}) => {
    const existIcon = FileIcon({ mimeType: "", fileName: "" })
    
    const formatedByte = useFormatBytes(file.size)

    return (
        <Card className="col-span-3 flex flex-row items-center justify-between p-5">
            <div className="flex items-center gap-x-2">
                    {existIcon}
                <div className="space-y-1">
                    <h3 className="text-md font-semibold capitalize line-clamp-1" title={file.name}>{file.name}</h3>
                    <p className="text-sm font-medium">Charter (Required) · {formatedByte}</p>
                </div>
            </div>
            <Button className="p-0 px-3 py-5" variant={"default"}>
                <Trash2 className="size-5 text-primary-secondary"/>
            </Button>
        </Card>
    )
}