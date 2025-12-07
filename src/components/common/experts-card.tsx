import { cn } from "@/lib/utils";
import * as Separator from "@radix-ui/react-separator";
import { MessageCircleMore, PhoneIcon, Star } from "lucide-react";
import { Button, Card } from "../ui";

interface ExpertCardActions {
    onChat?: (id: string) => void;
    onCall?: (id: string) => void;
}

interface ExpertCardProps extends React.HTMLAttributes<HTMLDivElement> {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    direction: string;
    experience: string;
    priceLabel: string;
    className?: string;
    actions?: ExpertCardActions;
}

export function ExpertCard({
    id,
    name,
    avatar,
    rating,
    direction,
    experience,
    priceLabel,
    actions,
    className,
    ...rest
}: ExpertCardProps) {
    return (
        <Card
            {...rest}
            className={cn(
                "w-full max-w-400 min-h-44 rounded-2xl bg-background p-4 sm:p-6 shadow-sm",
                className
            )}>
            <div className='flex gap-5 items-center'>
                <img
                    src={avatar}
                    alt={name}
                    className='w-24 h-28 rounded-2xl object-cover'
                />
                <div className='flex-1'>
                    <div className='flex items-center justify-between'>
                        <h3 className='text-lg font-semibold text-gray-900'>{name}</h3>
                        <div className='flex items-center gap-1 text-red-500 font-semibold'>
                            <span>{rating}</span> <Star />
                        </div>
                    </div>

                    <Separator.Root
                        orientation='horizontal'
                        className='h-[1px] bg-gray-200 w-full my-3'
                    />

                    <div className='flex gap-2 text-sm mt-2'>
                        <span className='text-gray-500'>Yo'nalish:</span>
                        <span className='font-medium text-gray-800'>{direction}</span>
                    </div>
                    <div className='flex items-center justify-between mt-2 text-sm'>
                        <div className='flex gap-2'>
                            <span className='text-gray-500'>Tajriba:</span>
                            <span className='font-medium'>{experience}</span>
                        </div>
                        <div className='font-semibold text-gray-900'>{priceLabel}</div>
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-2 gap-4 mt-5'>
                <Button
                    onClick={() => actions?.onChat?.(id)}
                    className='flex items-center justify-center gap-2 rounded-xl border border-slate-300 py-3 text-primary text-xl hover:bg-red-50 transition'>
                    <MessageCircleMore /> Chat
                </Button>
                <Button
                    onClick={() => actions?.onCall?.(id)}
                    className='flex items-center justify-center border border-slate-300 gap-2 rounded-xl py-3 text-primary text-xl hover:bg-red-50 transition'>
                    <PhoneIcon /> Call
                </Button>
            </div>
        </Card>
    );
}
