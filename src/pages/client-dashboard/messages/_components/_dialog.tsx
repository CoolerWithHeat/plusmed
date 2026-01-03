import type { ReactNode } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components"

export const DialogComponent = ({ header, content }: {
    header: ReactNode,
    content: ReactNode
}) => {
    return (
        <Dialog>
            <DialogHeader onClick={() => { console.log("clicked") }}>{header}</DialogHeader>
            <DialogContent asChild>
                <DialogHeader>
                    <DialogTitle>Share link</DialogTitle>
                    <DialogDescription>
                        Anyone who has this link will be able to view this.
                    </DialogDescription>
                </DialogHeader>
                {content}
            </DialogContent>
        </Dialog>
    )
}