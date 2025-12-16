import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ExpertCard, ExpertCardSkeleton } from "@/components/common/experts-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Doctor } from "@/types/doctor";

interface RelatedSpecialistsProps {
  title?: string;
  specialists: Doctor[];
  isLoading?: boolean;
}

export function RelatedSpecialists({
  title,
  specialists,
  isLoading = false,
}: RelatedSpecialistsProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="bg-muted/30 py-8">
      <div className="px-10">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">
              {title || t(
    "landing-parts.doctor-profile.related-specialists.title"
  )}
            </h2>
            <div className="flex gap-2">
              <CarouselPrevious
                iconSize={24}
                variant={"customizable"}
                className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full py-5"
              />
              <CarouselNext
                iconSize={24} 
                variant={"customizable"}
                className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full py-5"
              />
            </div>
          </div>

          <CarouselContent className="-ml-4">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, index) => (
                <CarouselItem
                  key={`skeleton-${index}`}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4"
                >
                  <ExpertCardSkeleton className="border border-border/50 bg-background" />
                </CarouselItem>
              ))
            ) : (
              specialists.map((specialist) => (
                <CarouselItem
                  key={specialist.id}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4"
                >
                  <ExpertCard
                    expertInfo={specialist}
                    className="border border-border/50 bg-background"
                    onClick={() => navigate(`/specialists/${specialist.id}`)}
                    actions={{
                      onChat: (id) => console.log("Chat:", id),
                      onCall: (id) => console.log("Call:", id),
                    }}
                  />
                </CarouselItem>
              ))
            )}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
}
