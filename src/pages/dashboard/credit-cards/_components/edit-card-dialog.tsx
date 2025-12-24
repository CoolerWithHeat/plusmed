import { zodResolver } from "@hookform/resolvers/zod";
import type { TFunction } from "i18next";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn, formatNumberWithSpace } from "@/lib/utils";
import type { CreditCard } from "@/services/credit-cards";
import { CreditCardsAPI } from "@/services/credit-cards";

const CARD_BACKGROUNDS = Array.from(
	{ length: 15 },
	(_, i) => `/images/card_type_images/card_background_${i + 1}.png`,
);

interface EditCardDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	card: CreditCard | null;
}

const createEditCardFormSchema = (t: TFunction) =>
	z.object({
		cardName: z
			.string()
			.min(1, t("creditCards.errors.cardNameRequired"))
			.max(20),
	});

type EditCardFormData = z.infer<ReturnType<typeof createEditCardFormSchema>>;

export function EditCardDialog({
	open,
	onOpenChange,
	card,
}: EditCardDialogProps) {
	const { t } = useTranslation();
	const [carouselApi, setCarouselApi] = useState<CarouselApi>();
	const [selectedBackground, setSelectedBackground] = useState(0);

	const form = useForm<EditCardFormData>({
		resolver: zodResolver(createEditCardFormSchema(t)),
		defaultValues: {
			cardName: "",
		},
		mode: "onChange",
	});

	const {
		register,
		handleSubmit,
		watch,
		setValue,
		reset,
		formState: { errors },
	} = form;

	const cardName = watch("cardName");

	const creditCardsApi = new CreditCardsAPI();
	const editCardMutation = creditCardsApi.useEditCard();

	useEffect(() => {
		if (open && card) {
			setValue("cardName", card.name);
			const imageName = card.image.split("/").pop() || "";
			const currentIndex = CARD_BACKGROUNDS.findIndex((bg) => {
				const bgFileName = bg.split("/").pop() || "";
				return bgFileName === imageName;
			});
			
			if (currentIndex !== -1) {
				setSelectedBackground(currentIndex);
				if (carouselApi) {
					carouselApi.scrollTo(currentIndex);
				}
			} else {
				setSelectedBackground(0);
			}
		}
	}, [open, card, setValue, carouselApi]);

	useEffect(() => {
		if (!open) {
			reset();
			setSelectedBackground(0);
		}
	}, [open, reset]);

	useEffect(() => {
		if (!carouselApi) return;

		const onSelect = () => {
			setSelectedBackground(carouselApi.selectedScrollSnap());
		};

		carouselApi.on("select", onSelect);
		return () => {
			carouselApi.off("select", onSelect);
		};
	}, [carouselApi]);

	const onSubmit = async (data: EditCardFormData) => {
		if (!card) return;

		try {
			const imagePath = CARD_BACKGROUNDS[selectedBackground];
			const imageFilename = imagePath.split("/").pop() || "";

			await editCardMutation.mutateAsync({
				id: card.id,
				cardName: data.cardName,
				image: imageFilename,
			});

			toast.success(t("creditCards.success.cardUpdated"));
			onOpenChange(false);
		} catch {
			toast.error(t("creditCards.errors.editCardFailed"));
		}
	};

	if (!card) return null;

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="!max-w-sm max-h-[100vh] rounded-2xl overflow-y-auto p-4">
				<DialogHeader>
					<DialogTitle className="text-center text-lg font-semibold">
						{t("creditCards.editCard")}
					</DialogTitle>
				</DialogHeader>

				<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
					<div className="relative">
						<Carousel
							setApi={setCarouselApi}
							opts={{ loop: true }}
							className="w-full max-w-xs mx-auto"
						>
							<CarouselContent>
								{CARD_BACKGROUNDS.map((bg, index) => (
									<CarouselItem key={index}>
										<div className="relative rounded-lg overflow-hidden aspect-[1.6/1]">
											<img
												src={bg}
												alt={`Card background ${index + 1}`}
												className="w-full h-full object-cover"
											/>
											<div className="absolute inset-0 p-3 flex flex-col justify-between text-white">
												<div className="font-semibold text-sm truncate">
													{cardName || "Card Name"}
												</div>
												<div className="space-y-0.5">
													<div className="text-sm font-mono tracking-wider">
														{formatNumberWithSpace(+card.number, 'card')}
													</div>
													<div className="text-xs">{card.expireDate || ""}</div>
												</div>
											</div>
										</div>
									</CarouselItem>
								))}
							</CarouselContent>
							<CarouselPrevious
								type="button"
								className="left-[-16px] h-8 w-8"
							/>
							<CarouselNext type="button" className="right-[-16px] h-8 w-8" />
						</Carousel>

						<div className="flex justify-center items-center gap-1 mt-2 text-xs text-muted-foreground">
							<span className="font-medium text-primary">
								{selectedBackground + 1}
							</span>
							<span>/</span>
							<span>{CARD_BACKGROUNDS.length}</span>
						</div>
					</div>

					<div className="space-y-1">
						<Label htmlFor="cardName" className="text-xs">
							{t("creditCards.cardName")}
						</Label>
						<Input
							id="cardName"
							{...register("cardName")}
							onChange={(e) => {
								if (e.target.value.length <= 20) {
									setValue("cardName", e.target.value, { shouldValidate: true });
								}
							}}
							placeholder={t("creditCards.cardNamePlaceholder")}
							maxLength={20}
							className={cn("h-9", errors.cardName && "border-red-500")}
						/>
						{errors.cardName && (
							<p className="text-xs text-red-500">{errors.cardName.message}</p>
						)}
					</div>

					<div className="flex gap-2">
						<Button
							type="button"
							variant="outline"
							onClick={() => onOpenChange(false)}
							disabled={editCardMutation.isPending}
							className="flex-1"
						>
							{t("common.cancel")}
						</Button>
						<Button
							type="submit"
							disabled={editCardMutation.isPending}
							className="flex-1 bg-primary hover:bg-primary text-white font-medium h-10"
						>
							{editCardMutation.isPending ? (
								<Loader2 className="w-4 h-4 animate-spin" />
							) : (
								t("creditCards.save")
							)}
						</Button>
					</div>
				</form>
			</DialogContent>
		</Dialog>
	);
}
