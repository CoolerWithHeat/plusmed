import { useState } from "react";
import { useTranslation } from "react-i18next";
import CardIcon from "@/components/icons/card-icon";
import { Copy, Plus } from "lucide-react";
import { useClipboard } from "@/hooks/use-copy";
import { AddCardDialog } from "./_components/add-card-dialog";
import PageWrapper from "@/components/common/page-wrapper";
import { TopUpDialog } from "@/pages/main-landing/pages/specialist-profile/_components/_shared/top-up-dialog";

export default function CreditsCardsPage() {
	const { t } = useTranslation();
	const { copyToClipboard, isCopied } = useClipboard();
	const [isAddCardDialogOpen, setIsAddCardDialogOpen] = useState(false);
	const [isTopUpDialogOpen, setIsTopUpDialogOpen] = useState(false);

	const handleTopUp = (amount: number, method: string) => {
		console.log("Top up:", amount, method);	
	};

	return (
		<PageWrapper className="space-y-6 bg-background rounded-lg px-4">
			<div>
				<h1 className="text-2xl font-semibold mb-2">
					{t("navigationLinks.credits-cards")}
				</h1>
				<p className="text-muted-foreground">
					{t("creditCards.manageCards")}
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{/* Primary Card */}
				<div className="relative group max-w-xl">
					<div className="transition-transform duration-300 relative">
						<CardIcon className="w-full h-auto drop-shadow-xl" />
						
						{/* Card Content Overlay */}
						<div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
							{/* Top Section */}
							<div className="flex justify-between items-start">
								<div className="text-white">
									<button
									type="button"
									onClick={() => setIsTopUpDialogOpen(true)}
									className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
								>
									{t("creditCards.topUp")}
								</button>
									<div className="text-xs opacity-90 mt-2">{t("creditCards.onlineConsultation")}</div>
								</div>
								
							</div>

							{/* Bottom Section */}
							<div className="space-y-3">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-2">
										<span className="text-base font-mono tracking-wider">1111 2963 6819 0616</span>
										<button
											type="button"
											onClick={(e) => {
												e.stopPropagation();
												copyToClipboard("1111296368190616", t("creditCards.cardNumberCopied"));
											}}
											className="hover:opacity-70 transition-opacity active:scale-95"
											aria-label="Copy card number"
										>
											<Copy className={`h-4 w-4 cursor-pointer ${isCopied ? "text-green-400" : ""}`} />
										</button>
									</div>
									<span className="text-base font-bold">0 UZS</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Add New Card */}
				<button
					type="button"
					onClick={() => setIsAddCardDialogOpen(true)}
					className="group relative aspect-[358/184] rounded-3xl border-2 border-dashed border-gray-300 hover:border-primary transition-colors duration-300 flex flex-col items-center justify-center gap-4 bg-gray-50/50 hover:bg-gray-100/50"
				>
					<div className="w-12 h-12 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
						<Plus />
					</div>
					<span className="text-xl font-medium text-muted-foreground group-hover:text-foreground transition-colors">
						{t("creditCards.addNewCard")}
					</span>
				</button>
			</div>

			<AddCardDialog
				open={isAddCardDialogOpen}
				onOpenChange={setIsAddCardDialogOpen}
			/>

			<TopUpDialog
				open={isTopUpDialogOpen}
				onOpenChange={setIsTopUpDialogOpen}
				onSubmit={handleTopUp}
			/>
		</PageWrapper>
	);
}
