import { useTranslation } from "react-i18next";
import {
    Card,
    CardContent,
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious
} from "@/components/ui";

interface SpecialistProps {
    disease: string;
    icon: string;
}

const SymptomsCarousel = () => {
    const { t } = useTranslation();

    const cards: SpecialistProps[] = [
        { disease: "Qandli diabet", icon: "public/icons/Frame (1).svg" },
        { disease: "Yurakdagi muammolar", icon: "public/icons/Frame (2).svg" },
        { disease: "Teri kasalliklari", icon: "public/icons/Frame (3).svg" },
        { disease: "Ginekologik muammolar", icon: "public/icons/Frame (4).svg" },
        { disease: "Bosh og‘rig‘i", icon: "public/icons/Frame (5).svg" },
        { disease: "Qandli diabet", icon: "public/icons/Frame (6).svg" },
        { disease: "O‘pka kasalligi", icon: "public/icons/Frame (7).svg" },
        { disease: "Gormonal kasalliklar", icon: "public/icons/Frame (8).svg" },
        { disease: "Qandli diabet", icon: "public/icons/Frame (1).svg" },
        { disease: "Yurakdagi muammolar", icon: "public/icons/Frame (2).svg" },
        { disease: "Teri kasalliklari", icon: "public/icons/Frame (3).svg" },
        { disease: "Ginekologik muammolar", icon: "public/icons/Frame (4).svg" },
        { disease: "Bosh og‘rig‘i", icon: "public/icons/Frame (5).svg" },
        { disease: "Qandli diabet", icon: "public/icons/Frame (6).svg" },
        { disease: "O‘pka kasalligi", icon: "public/icons/Frame (7).svg" },
        { disease: "Gormonal kasalliklar", icon: "public/icons/Frame (8).svg" }
    ];

    return (
        <div className="w-full flex justify-center mb-20">
            <div className="w-full max-w-[1400px]">
                <Carousel className="w-full">
                    <CarouselContent className="flex gap-x-1">
                        {cards.map((card, index) => (
                            <CarouselItem
                                key={index}
                                className="basis-auto"
                            >
                                <Card className="w-40 h-48 flex flex-col items-center justify-center rounded-xl shadow-sm  bg-white cursor-pointer hover:shadow-md transition">
                                    <CardContent className="flex flex-col items-center justify-center p-4 gap-3">
                                        <img src={card.icon} alt={card.disease} className="w-12 h-12" />
                                        <p className="text-center text-sm font-medium text-gray-700">
                                            {card.disease}
                                        </p>
                                    </CardContent>
                                </Card>
                            </CarouselItem>
                        ))}
                    </CarouselContent>

                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>
        </div>
    );
};

export default SymptomsCarousel;
