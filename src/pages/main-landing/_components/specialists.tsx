import { H3 } from "@/components/typography";
import { Card, CardContent } from "@/components/ui";
import { useTranslation } from "react-i18next";
import specialistsImage from "@/assets/specialist-image.svg"

interface SpecialistProps {
    specialist: string;
    imageUrl: string;
    description: string;
}

const Specialists = () => {
    const { t } = useTranslation();
    const cards: SpecialistProps[] = [
        { specialist: t("landing-parts.specialists.gynecologist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.pediatrician"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.urologist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.otorhinolaryngology"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.endocrinologist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.dermatovenerologist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.allergist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.neurologist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.psychologist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.gastroenterologist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.therapist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
        { specialist: t("landing-parts.specialists.otolaryngologist"), imageUrl: specialistsImage, description: t("landing-parts.specialists.gynecologist-description") },
    ];

    return (
        <div className="flex flex-col gap-y-9 items-center">
            <div className="mx-auto container flex flex-col gap-3">
                <H3 className="font-montserrat">
                    {t("landing-parts.specialists.title")}
                </H3>

                <div
                    className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
                >
                    {cards.map((card, index) => (
                        <Card
                            key={index}
                            className="border w-full h-full flex items-center rounded-2xl"
                        >
                            <CardContent className="flex gap-x-4 w-full h-full items-center justify-start px-4">
                                <img
                                    src={card.imageUrl}
                                    alt="specialist"
                                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover"
                                />

                                <div className="flex flex-col gap-y-1">
                                    <h2 className="text-text-color font-bold text-lg font-montserrat">
                                        {card.specialist}
                                    </h2>
                                    <p className="text-text-color text-sm leading-snug font-montserrat">
                                        {card.description}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Specialists;
