import { useTranslation } from "react-i18next";
import { Card, CardContent, Skeleton } from "@/components";
import { H3 } from "@/components/typography";

interface ISpecialistsLoading {
	skeletonCount?: number;
}

const SpecialistsLoading = ({ skeletonCount = 6 }: ISpecialistsLoading) => {
	const { t } = useTranslation();

	return (
		<div className="flex flex-col gap-y-9 items-center py-2">
			<div className="mx-auto container flex flex-col gap-7">
				<H3 className="font-montserrat uppercase leading-10">
					{t("landing-parts.specialists.title")}
				</H3>

				<div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
					{[...Array(skeletonCount)].map((_, index) => (
						<Card
							key={index}
							className="border w-full h-full flex items-center rounded-2xl px-3 py-3.5 animate-pulse"
						>
							<CardContent className="flex gap-x-4 w-full h-full items-center justify-start px-4">
								<div className="flex items-center space-x-4">
									<Skeleton className="h-12 w-12 rounded-full" />
									<div className="space-y-2">
										<Skeleton className="h-4 w-300" />
										<Skeleton className="h-4 w-60" />
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
};

export default SpecialistsLoading;
