/** @format */

import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import specialistsImage from "@/assets/specialist-image.svg";
import { Card, CardContent } from "@/components";
import { H3 } from "@/components/typography";

interface SpecialistProps {
	specialist: string;
	imageUrl: string;
	description: string;
}

const Specialists = () => {
	const { t } = useTranslation();
	const cards: SpecialistProps[] = [
		{
			specialist: t("landing-parts.specialists.gynecologist"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.pediatrician"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.urologist"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.otorhinolaryngology"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.endocrinologist"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.dermatovenerologist"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.allergist"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.neurologist"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.psychologist"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.gastroenterologist"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
		{
			specialist: t("landing-parts.specialists.therapist"),
			imageUrl: specialistsImage,
			description: t("landing-parts.specialists.gynecologist-description"),
		},
	];

	return (
		<div className="flex flex-col gap-y-9 items-center py-2">
			<div className="mx-auto container flex flex-col gap-7">
				<H3 className="font-montserrat uppercase leading-10">
					{t("landing-parts.specialists.title")}
				</H3>

				<div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
					{cards.map((card, index) => (
						<Card
							key={index}
							className="border w-full h-full flex items-center rounded-2xl px-2 py-2.5"
						>
							<CardContent className="flex gap-x-4 w-full h-full items-center justify-start px-4">
								<img
									src={card.imageUrl}
									alt="specialist"
									className="w-16 h-16 object-cover"
								/>

								<div className="flex flex-col gap-y-1">
									<h2 className="text-text-color font-semibold text-base font-montserrat">
										{card.specialist}
									</h2>
									<p className="text-text-color text-sm leading-snug font-montserrat">
										{card.description}
									</p>
								</div>
							</CardContent>
						</Card>
					))}

					<Link to="/specialists">
						<Card className="border w-full h-full flex items-center rounded-2xl transition-colors cursor-pointer lg:p-2 p-4">
							<CardContent className="flex gap-x-4 w-full h-full items-center justify-start px-4">
								<svg
									width="48"
									height="48"
									viewBox="0 0 48 48"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M20 26C27.732 26 34 29.5817 34 34C34 38.4183 27.732 42 20 42C12.268 42 6 38.4183 6 34C6 29.5817 12.268 26 20 26ZM31.7734 26.0654C37.5598 26.4941 42 28.9876 42 32C41.9999 34.1553 39.7263 36.0456 36.3135 37.1035C36.7599 36.1194 37 35.0776 37 34C37 30.882 34.9946 28.0671 31.7734 26.0654ZM20 6C24.4183 6 28 9.58172 28 14C28 18.4183 24.4183 22 20 22C15.5817 22 12 18.4183 12 14C12 9.58172 15.5817 6 20 6ZM30.252 10.0059C33.4486 10.1381 35.9999 12.7709 36 16C36 19.3137 33.3136 21.9999 30 22C29.2699 22 28.57 21.8697 27.9229 21.6309C29.8282 19.653 31 16.9633 31 14C31 12.591 30.7347 11.244 30.252 10.0059Z"
										className="fill-primary"
									/>
								</svg>
								<div className="flex flex-col gap-y-1 flex-1">
									<h2 className="text-text-color font-semibold text-base font-montserrat">
										{t("landing-parts.specialists.all-specialists")}
									</h2>
								</div>
								<ChevronRight className="w-5 h-5 text-gray-400" />
							</CardContent>
						</Card>
					</Link>
				</div>
			</div>
		</div>
	);
};

export default Specialists;
