import { Button, Dialog, DialogContent, DialogTrigger, Popover, PopoverContent, PopoverTrigger } from "@/components"
import { cn } from "@/lib/utils"
import { CircleDollarSign, EllipsisVertical, Trash2 } from "lucide-react"
import { ConfirmationStep } from "@/pages/main-landing/pages/specialist-profile/_components/appointment-steps"

const CHAT_REFINER_DATA = [
    {
        label: "cash_to_chat",
        title: "Cash to chat",
        icon: CircleDollarSign,
        isDisabled: false
    }
]

export const Refiner = () => {
    return (
        <Popover>
            <PopoverTrigger>
                <Button variant={"outline"} className="p-0 px-3 py-4">
                    <EllipsisVertical className="size-5 text-foreground" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="inline-block w-50 mr-5  p-2" side="bottom" align="start" sideOffset={10}>
                <ul className="">
                    {
                        CHAT_REFINER_DATA.map((option) => (
                            <Dialog key={option.label}>
                                <DialogTrigger>
                                    <li
                                        className={cn("relative flex items-center space-x-2 cursor-pointer p-2", "rounded-sm", "hover:bg-muted", "after:absolute after:content-[''] after:left-0 after:-bottom-0 after:w-full after:h-[1px] after:bg-muted")}
                                    >
                                        {<option.icon className="text-foreground size-4" />}
                                        <span className="text-sm">{option.title}</span>
                                    </li>
                                </DialogTrigger>
                                <DialogContent>
                                    <ConfirmationStep />
                                </DialogContent>
                            </Dialog>

                        ))
                    }
                    <li className={cn("flex items-center space-x-2 cursor-pointer p-2", "rounded-sm", "hover:bg-muted")} >
                        {<Trash2 className="size-4 text-primary" />}
                        <span className="text-sm text-primary">Delete chat</span>
                    </li>
                </ul>
            </PopoverContent>
        </Popover >
    )
}