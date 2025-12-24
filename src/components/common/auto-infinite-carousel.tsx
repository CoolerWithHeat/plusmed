import Autoplay from "embla-carousel-autoplay";
import {
	Carousel,
	CarouselContent,
	CarouselNext,
	CarouselPrevious
} from "@/components/ui/carousel";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IClass {
	content?: string
}

interface IProps { 
	children: ReactNode; 
	dataLength: number;
	className?: Partial<IClass>; 
}

export function AutoInfiniteCarousel({ children, dataLength, className }: IProps ) {
	const plugin = useRef(Autoplay({ delay: 3500, stopOnInteraction: true }));
	console.log(dataLength);

	return (
		<Carousel
			plugins={[plugin.current]}
			className="w-full"
			opts={{
				align: "start",
				loop: true,
				axis: "x",
				slidesToScroll: "auto",
				breakpoints: {
					"(min-width: 768px)": {
						slidesToScroll: 1,
					},
				},
				startIndex: 0,
				inViewThreshold: 0,
				skipSnaps: true,
				watchResize: true
			}}
		>
			<CarouselContent className={cn("gap-x-[15px] py-10 items-start", className?.content)}>{children}</CarouselContent>
			{
				dataLength > 6 && (
					<>
						<CarouselPrevious
							iconSize={24}
							variant={"customizable"}
							className="left-0 md:-left-6 w-10 h-10 p-0  bg-[hsl(348,81%,94%)] shadow-none hover:shadow-none rounded-full py-5"
						/>
						<CarouselNext
							iconSize={24}
							variant={"customizable"}
							className="right-0 w-10 h-10 p-0 md:-right-2 bg-[hsl(348,81%,94%)] shadow-none hover:shadow-none rounded-full py-5"
						/>
					</>
				)
			}
		</Carousel>
	);
}
