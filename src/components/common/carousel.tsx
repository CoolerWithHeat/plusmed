import type { ReactNode } from "react";
import {
    Carousel,
    CarouselNext,
    CarouselPrevious,
} from "@/components";

interface DoctorCarouselProps {
    children: ReactNode;
    total: number
}

export default function CarouselComponent({ children, total }: DoctorCarouselProps) {
    return (
        <div className="relative">
            <Carousel
                className="w-full"
                opts={{
                    align: "start",
                    loop: true,
                    slidesToScroll: 2,
                }}
            >
                {children}
                {total > 3 && (
                    <div className="absolute -top-14 right-0 flex gap-2">
                        <CarouselPrevious
                            iconSize={20}
                            variant={"customizable"}
                            className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(348,81%,94%)] hover:bg-[hsl(348,81%,90%)] shadow-none hover:shadow-none rounded-full"
                        />
                        <CarouselNext
                            iconSize={20}
                            variant={"customizable"}
                            className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(348,81%,94%)] hover:bg-[hsl(348,81%,90%)] shadow-none hover:shadow-none rounded-full"
                        />
                    </div>
                )}
            </Carousel>
        </div>
    );
}
