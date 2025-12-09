/** @format */

import * as Separator from "@radix-ui/react-separator";
import { cn } from "@/lib/utils";
import { MessageCircleMore, Phone, Star } from "lucide-react";
import { Button } from "../ui";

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

interface ExpertCardActions {
  onChat?: (id: string) => void;
  onCall?: (id: string) => void;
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
    <div
      {...rest}
      className={cn(
        "w-full max-w-[440px] min-h-[167px] rounded-xl bg-white p-2 sm:p-4 shadow-sm",
        className
      )}>
      <div className='flex gap-5'>
        <img
          src={avatar}
          alt={name}
          className='w-[79px] h-[79px] rounded-2xl object-cover'
        />
        <div className='flex-1 flex flex-col justify-center'>
          <div className='flex items-center justify-between'>
            <h3 className='text-lg font-semibold text-gray-900'>{name}</h3>
            <div className='flex items-center gap-1 text-red-500 font-semibold'>
              <span>{rating}</span> <Star fill='red' />
            </div>
          </div>
          <Separator.Root
            orientation='horizontal'
            className='h-[1px] bg-gray-200 w-full my-1'
          />
          <div className='flex gap-2 text-sm'>
            <span className='text-gray-500'>Yo'nalish:</span>
            <span className='font-medium text-gray-800'>{direction}</span>
          </div>
          <div className='flex items-center justify-between mt-0.5 text-sm'>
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
          variant='outline'
          onClick={() => actions?.onChat?.(id)}
          className='flex items-center justify-center hover:text-primary  hover:bg-background h-10 gap-2 bg-background rounded-xl border border-[rgba(0, 13, 36, 0.1)] text-primary py-2'>
          <MessageCircleMore size={12} /> <span>Chat</span>
        </Button>
        <Button
          variant='outline'
          onClick={() => actions?.onCall?.(id)}
          className='flex items-center justify-center hover:text-primary hover:bg-background h-10 bg-background border border-[rgba(0, 13, 36, 0.1)] gap-2 rounded-xl py-2 text-primary'>
          <Phone size={12} className='text-primary fill-primary' />
          <span>Call</span>
        </Button>
      </div>
    </div>
  );
}
