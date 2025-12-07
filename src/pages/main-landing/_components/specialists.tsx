import { Card, CardContent } from "@/components/ui";
import { useTranslation } from "react-i18next";

interface SpecialistProps {
    specialist: string;
    imageUrl: string;
    description: string;
}

const Specialists = () => {
    const { t } = useTranslation();
    const cards: SpecialistProps[] = [
        { specialist: t("landing-parts.specialists.gynecologist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.pediatrician"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.urologist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.otorhinolaryngology"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.endocrinologist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.dermatovenerologist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.allergist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.neurologist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.psychologist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.gastroenterologist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.therapist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.otolaryngologist"), imageUrl: "src/assets/specialist-image.svg", description: t("landing-parts.specialists.gynecologist-description") },
    ];

    return (
        <div className="flex flex-col gap-y-9 items-center">
            <h2 className="text-2xl font-semibold font-montserrat text-center">
                {t("landing-parts.specialists.title")}
            </h2>

            <div
                className=" w-full px-4 md:px-10 lg:px-72 pb-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
            >
                {cards.map((card, index) => (
                    <Card
                        key={index}
                        className="border border-gray-300 w-full lg:max-h-28 md:max-h-32 h-full flex items-center rounded-2xl"
                    >
                        <CardContent className="flex gap-x-4 w-full h-full items-center justify-start px-4">
                            <img
                                src={card.imageUrl}
                                alt="Specialist"
                                className="w-16 h-16 sm:w-20 sm:h-20 object-cover"
                            />

                            <div className="flex flex-col gap-y-1">
                                <h2 className="text-text-color font-semibold text-lg">
                                    {card.specialist}
                                </h2>
                                <p className="text-text-color text-sm leading-snug">
                                    {card.description}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Specialists;
