"use client";
import useEmblaCarousel from "embla-carousel-react";
import Button from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CategoryItem {
    title: string;
    icon: string;
}

interface Props {
    items: CategoryItem[];
}

export function HealthConcernsCarousel({ items }: Props) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: "start",
        loop: false,   // 🔥 CHEKSIZ AYLANISH YOQILDI
        skipSnaps: false,
    });

    const scrollPrev = () => emblaApi?.scrollPrev();
    const scrollNext = () => emblaApi?.scrollNext();

    return (
        <div className="relative w-full py-6">

            {/* LEFT BUTTON */}
            <Button
                variant="outline"
                size="icon"
                onClick={scrollPrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/70 backdrop-blur-md shadow-md hover:bg-white"
            >
                <ChevronLeft className="text-red-500" />
            </Button>

            {/* Carousel */}
            <div ref={emblaRef} className="overflow-hidden">
                <div className="flex gap-4">
                    {items.map((item, index) => (
                        <Card
                            key={`${item.title}-${index}`}
                            className={`min-w-40 md:min-w-45 rounded-xl shadow-sm ${item === items.at(-1) ? "mr-5": ""}`}
                        >
                            <CardContent className="flex flex-col items-center justify-center py-6">
                                <img
                                    src={item.icon}
                                    alt={item.title}
                                    className="w-12 h-12 mb-3"
                                />
                                <p className="text-sm font-semibold text-center text-gray-800">
                                    {item.title}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* RIGHT BUTTON */}
            <Button
                variant="outline"
                size="icon"
                onClick={scrollNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/70 backdrop-blur-md shadow-md hover:bg-white"
            >
                <ChevronRight className="text-red-500" />
            </Button>
        </div>
    );
}
