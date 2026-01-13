import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { getIconForSpecialtyCode } from "@/utils/specialty-icon-mapper";

interface Specialty {
  id: number;
  name: string;
  code: string;
}

interface SpecialtyCarouselProps {
  specialties: Specialty[];
  selectedSpecialtyId: number | null;
  isLoading?: boolean;
  onSelectSpecialty: (specialtyId: number) => void;
  setCarouselApi?: (api: CarouselApi) => void;
}

export function SpecialtyCarousel({
  specialties,
  selectedSpecialtyId,
  isLoading = false,
  onSelectSpecialty,
  setCarouselApi,
}: SpecialtyCarouselProps) {
  const hasMoreThan3 = specialties.length > 3;

  if (isLoading) {
    return (
      <div className="flex gap-2 overflow-hidden">
        {[...Array(6)].map((_, idx) => (
          <div
            key={idx}
            className="w-[120px] h-[140px] rounded-3xl bg-gray-200 dark:bg-gray-700 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <Carousel
      className="w-full"
      opts={{
        align: "start",
        loop: true,
        slidesToScroll: "auto",
        axis: "x",
        breakpoints: {
          "(min-width: 768px)": {
            slidesToScroll: 1,
          },
        },
      }}
      setApi={setCarouselApi}
    >
      <CarouselContent className="-ml-2 gap-x-2">
        {specialties.map((specialty) => (
          <CarouselItem
            key={specialty.id}
            className="select-none basis-auto w-[120px] h-[125px] pl-2 my-2"
          >
            <button
              type="button"
              onClick={() => onSelectSpecialty(specialty.id)}
              className="w-full"
            >
              <Card
                className={cn(
                  "w-[120px] h-[125px] rounded-xl border transition-all duration-300 cursor-pointer group py-4",
                  selectedSpecialtyId === specialty.id
                    ? "border-primary bg-primary/5 dark:bg-primary/10 shadow-md"
                    : "border-gray-100 dark:border-gray-700 hover:drop-shadow-[0_1px_9px_hsla(0,0%,0%,0.05)] bg-background dark:hover:bg-gray-800"
                )}
              >
                <CardContent className="p-0 flex flex-col items-center justify-between h-full">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full transition-colors duration-300">
                    <img
                      src={getIconForSpecialtyCode(specialty.code)}
                      alt={specialty.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h5
                    title={specialty.name}
                    className="text-center w-full truncate px-3 pt-2 text-sm text-text-saturation dark:text-gray-300 transition-colors duration-300 font-medium font-montserrat mt-1"
                  >
                    {specialty.name}
                  </h5>
                </CardContent>
              </Card>
            </button>
          </CarouselItem>
        ))}
      </CarouselContent>

      {hasMoreThan3 && (
        <>
          <CarouselPrevious
            iconSize={24}
            variant={"customizable"}
            className="-left-4 md:-left-5 w-10 h-10 bg-[hsl(348,81%,94%)] dark:bg-[hsl(348,81%,15%)] hover:dark:bg-[hsl(348,81%,20%)] shadow-md hover:shadow-lg rounded-full border-0"
          />
          <CarouselNext
            iconSize={24}
            variant={"customizable"}
            className="-right-4 md:-right-5 w-10 h-10 bg-[hsl(348,81%,94%)] dark:bg-[hsl(348,81%,15%)] hover:dark:bg-[hsl(348,81%,20%)] shadow-md hover:shadow-lg rounded-full border-0"
          />
        </>
      )}
    </Carousel>
  );
}
