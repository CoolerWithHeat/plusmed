import { Clock, Info, Mail, MapPin, Phone } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Contacsts() {
	return (
		<div className="min-h-screen bg-gray-50">
			<div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
				<nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
					<a href="/" className="hover:text-foreground transition-colors">
						Bosh sahifa
					</a>
					<span>→</span>
					<span className="text-foreground">Kontaktlar</span>
				</nav>

				<h1 className="mb-8 text-3xl font-semibold text-foreground">Kontaktlar</h1>

				<div className="mb-8">
					<h2 className="mb-3 text-xl font-semibold text-foreground">
						Aloqa markazi
					</h2>
					<p className="max-w-4xl text-sm leading-relaxed text-muted-foreground">
						Har kuni soat 9:00 dan 18:00 gacha ochiq. Saytda onlayn konsultatsiyalarni
						tashkil qilish va to'lash, dori-darmonlar va xizmatlar haqidagi savollarga
						javob berishga yordam beradi
					</p>
				</div>

				<div className="grid gap-8 lg:grid-cols-2">
					<div className="space-y-6">
						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<MapPin className="h-5 w-5 text-white" />
							</div>
							<div>
								<h3 className="mb-1 font-semibold text-foreground">Manzil</h3>
								<p className="text-sm text-muted-foreground">
									O'zbekiston, Toshkent shahri, Yashnobod tumani, Sarbon ko'chasi 1A.
									Mo'ljal: Mehmonxona GARNET
								</p>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<Phone className="h-5 w-5 text-white" />
							</div>
							<div>
								<h3 className="mb-1 font-semibold text-foreground">Telefon raqami</h3>
								<p className="text-sm text-muted-foreground">+998 99 895 03 03</p>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<Mail className="h-5 w-5 text-white" />
							</div>
							<div>
								<h3 className="mb-1 font-semibold text-foreground">Pochta</h3>
								<p className="text-sm text-muted-foreground">info@xmed.uz</p>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<Clock className="h-5 w-5 text-white" />
							</div>
							<div>
								<h3 className="mb-1 font-semibold text-foreground">Ish vaqti</h3>
								<p className="text-sm text-muted-foreground">dush-juma, 09:00-18:00</p>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
								<Info className="h-5 w-5 text-white" />
							</div>
							<div>
								<div className="space-y-1 text-sm">
									<p className="font-medium text-foreground">
										"TeleDoctor" MCHJ haqida malumot
									</p>
									<p className="text-muted-foreground">P/C: 20208 000 0 05400719 001</p>
									<p className="text-muted-foreground">
										Bank: "Milliy bank" AK Olmazor filiali
									</p>
									<p className="text-muted-foreground">MFO: 00876 INN: 308561903</p>
									<p className="text-muted-foreground">ОКЭД: 86900</p>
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
		</div>
	);
}
