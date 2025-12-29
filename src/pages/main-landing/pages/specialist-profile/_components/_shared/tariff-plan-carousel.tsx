import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { TariffCard } from "@/services/docstors";
import { TariffPlanCard } from "./tariff-plan-card";

interface TariffPlanCarouselProps {
  plans: TariffCard[];
  isLoading: boolean;
  selectedPlan: string;
  onSelectPlan: (planId: string) => void;
  emptyText?: string;
}

const CAROUSEL_NAV_CLASSES =
  "w-8 h-8 bg-[hsl(349,43%,85%)] dark:bg-[hsl(349,43%,30%)] hover:shadow-none rounded-full z-30 flex items-center justify-center";

export function TariffPlanCarousel({
  plans,
  isLoading,
  selectedPlan,
  onSelectPlan,
  emptyText = "No tariff plans available",
}: TariffPlanCarouselProps) {
  const renderSkeleton = () => (
    <>
      {[1, 2, 3].map((index) => (
        <CarouselItem key={index} className="pl-2 basis-1/3 min-w-0">
          <div className="w-full py-2 px-2 rounded-2xl bg-[#FFE4EA] dark:bg-gray-700 animate-pulse min-h-14 flex flex-col items-center justify-center gap-2">
            <div className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded" />
            <div className="h-3 w-12 bg-gray-300 dark:bg-gray-600 rounded" />
            <div className="h-4 w-20 bg-gray-300 dark:bg-gray-600 rounded" />
          </div>
        </CarouselItem>
      ))}
    </>
  );

  const renderEmpty = () => (
    <div className="text-center py-6 text-gray-500 dark:text-gray-400 w-full">
      {emptyText}
    </div>
  );

  const renderPlans = () => (
    <>
      {plans.map((plan) => (
        <CarouselItem key={plan.id} className="pl-2 basis-1/3 min-w-0">
          <TariffPlanCard
            plan={plan}
            isSelected={selectedPlan === String(plan.id)}
            onSelect={onSelectPlan}
          />
        </CarouselItem>
      ))}
    </>
  );

  return (
    <Carousel
      className="w-full"
      opts={{ align: "start", slidesToScroll: 1, loop: true }}
    >
      <CarouselPrevious
        iconSize={18}
        variant="customizable"
        className={cn(CAROUSEL_NAV_CLASSES, "left-0 md:-left-4")}
      />
      <CarouselNext
        iconSize={18}
        variant="customizable"
        className={cn(CAROUSEL_NAV_CLASSES, "right-0 md:-right-2")}
      />
      <CarouselContent className="-ml-2">
        {isLoading
          ? renderSkeleton()
          : plans.length === 0
          ? renderEmpty()
          : renderPlans()}
      </CarouselContent>
    </Carousel>
  );
}
