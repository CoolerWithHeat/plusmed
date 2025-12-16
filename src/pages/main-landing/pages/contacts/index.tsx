import { Clock, Info, Mail, MapPin, MoveRight, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { H2 } from "@/components/typography";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components/ui/breadcrumb";
import { Card } from "@/components/ui/card";

export default function Contacsts() {
	const { t } = useTranslation();

	return (
		<section className="min-h-screen bg-gray-50 py-5">
			<div className="container mx-auto space-y-6">
				<Breadcrumb>
					<BreadcrumbList>
						<BreadcrumbItem className="text-sm text-foreground">
							<BreadcrumbLink href="/">{t("contacts-page.breadcrumb.home")}</BreadcrumbLink>
						</BreadcrumbItem>
						<MoveRight size={12} />
						<BreadcrumbItem className="text-sm text-foreground">
							{t("contacts-page.breadcrumb.contacts")}
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">{t("contacts-page.title")}</H2>

				<div className="space-y-3">
					<h2 className="text-lg font-semibold text-foreground">
						{t("contacts-page.support-center.title")}
					</h2>
					<p className="max-w-4xl text-sm leading-relaxed text-muted-foreground">
						{t("contacts-page.support-center.description")}
					</p>
				</div>

				<div className="grid gap-8 lg:grid-cols-2">
					<div className="space-y-6">
						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<MapPin className="h-5 w-5 text-white" />
							</div>
							<div>
								<h3 className="mb-1 font-semibold text-foreground">{t("contacts-page.info.address.title")}</h3>
								<p className="text-sm text-muted-foreground">
									{t("contacts-page.info.address.value")}
								</p>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<Phone className="h-5 w-5 text-white" />
							</div>
							<div>
								<h3 className="mb-1 font-semibold text-foreground">{t("contacts-page.info.phone.title")}</h3>
								<p className="text-sm text-muted-foreground">+998 99 895 03 03</p>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<Mail className="h-5 w-5 text-white" />
							</div>
							<div>
								<h3 className="mb-1 font-semibold text-foreground">{t("contacts-page.info.email.title")}</h3>
								<p className="text-sm text-muted-foreground">info@xmed.uz</p>
							</div>	
						</div>

						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<Clock className="h-5 w-5 text-white" />
							</div>
							<div>
								<h3 className="mb-1 font-semibold text-foreground">{t("contacts-page.info.working-hours.title")}</h3>
								<p className="text-sm text-muted-foreground">{t("contacts-page.info.working-hours.value")}</p>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<Info className="h-5 w-5 text-white" />
							</div>
							<div>
								<div className="space-y-2 text-sm">
									<p className="font-medium text-foreground">
										{t("contacts-page.info.company.title")}
									</p>
									<p className="text-muted-foreground">{t("contacts-page.info.company.account")}</p>
									<p className="text-muted-foreground">
										{t("contacts-page.info.company.bank")}
									</p>
									<p className="text-muted-foreground">{t("contacts-page.info.company.mfo-inn")}</p>
									<p className="text-muted-foreground">{t("contacts-page.info.company.oked")}</p>
								</div>
							</div>
						</div>
					</div>

					<Card className="h-500 overflow-hidden">
						<iframe
							src="https://yandex.com/map-widget/v1/?ll=69.310000,41.340000&z=15&pt=69.310000,41.340000,pm2rdm"
							width="100%"
							height="100%"
							frameBorder="0"
							allowFullScreen
							className="h-full w-full"
							title="Location Map"
						/>
					</Card>
				</div>
			</div>
		</section>
	);
}
