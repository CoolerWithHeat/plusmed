import { Pencil2Icon } from "@radix-ui/react-icons";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { type MouseEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import PageWrapper from "@/components/common/page-wrapper";
import { TopUpDialog } from "@/components/common/transfer-money-modal";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { type CreditCard, CreditCardsAPI } from "@/services/credit-cards";
import { H2 } from "../../../components/typography";
import { AddCardDialog } from "./_components/add-card-dialog";
import { EditCardDialog } from "./_components/edit-card-dialog";
import { VerifyCardDialog } from "./_components/verify-card-dialog";

export function getCardsImagePath(url: string): string {
  const fileName = url.split("/").pop();
  return fileName ? `/images/card_type_images/${fileName}` : "";
}

export default function CreditsCardsPage() {
  const { t } = useTranslation();

  const [isAddCardDialogOpen, setIsAddCardDialogOpen] = useState(false);
  const [isEditCardDialogOpen, setIsEditCardDialogOpen] = useState(false);
  const [isVerifyCardDialogOpen, setIsVerifyCardDialogOpen] = useState(false);
  const [isTopUpDialogOpen, setIsTopUpDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState<CreditCard | null>(null);

  const creditCardsApi = new CreditCardsAPI();
  const { data: cardsResponse, isLoading } = creditCardsApi.useGetCardsList();
  const cards = cardsResponse?.data || [];
  const removeCardMutation = creditCardsApi.useRemoveCard();

  const handleEditCard = (card: CreditCard) => {
    setSelectedCard(card);
    setIsEditCardDialogOpen(true);
  };

  const handleVerifyCard = (card: CreditCard) => {
    setSelectedCard(card);
    setIsVerifyCardDialogOpen(true);
  };

  const handleDeleteCard = (card: CreditCard) => {
    setSelectedCard(card);
    setIsDeleteDialogOpen(true);
  };

  const confirmDeleteCard = async () => {
    if (!selectedCard) return;

    try {
      await removeCardMutation.mutateAsync({ id: selectedCard.id });
      toast.success(t("creditCards.success.cardRemoved"));
      setIsDeleteDialogOpen(false);
      setSelectedCard(null);
    } catch {
      toast.error(t("creditCards.errors.removeCardFailed"));
    }
  };

  function onTopUp(e: MouseEvent<HTMLButtonElement>, card: CreditCard) {
    e.preventDefault();
    e.stopPropagation();
    setSelectedCard(card);
    setIsTopUpDialogOpen(true);
  }

  return (
    <PageWrapper className="space-y-6">
      <DynamicBreadcrumbs
        items={[
          {
            link: location.pathname,
            title: t("navigationLinks.credits-cards"),
          },
        ]}
      />

      <div className="bg-background rounded-lg p-4 space-y-6">
        <div>
          <H2 className="border-none text-xl font-montserrat">
            {t("navigationLinks.credits-cards")}
          </H2>
          <p className="text-muted-foreground">
            {t("creditCards.manageCards")}
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card) => {
              const imageURL = getCardsImagePath(card.image);

              return (
                <div
                  key={card.id}
                  className={cn(
                    "relative group",
                    !card.verify && "cursor-pointer"
                  )}
                  onClick={() => {
                    if (!card.verify) handleVerifyCard(card);
                  }}
                >
                  <div className="relative">
                    <img
                      src={imageURL}
                      alt={card.name}
                      className="w-full rounded-3xl aspect-[358/200] object-cover"
                    />

                    <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                      <div className="flex justify-between">
                        <div>
                          <button
                            type="button"
                            onClick={(e) => onTopUp(e, card)}
                            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm"
                          >
                            {t("creditCards.topUp")}
                          </button>

                          <div className="mt-2">{card.name}</div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditCard(card);
                            }}
                            type="button"
                            className="p-2 bg-gray-500/20 rounded-lg hover:bg-gray-500/40 w-10 h-10 flex items-center justify-center"
                          >
                            <Pencil2Icon className="w-6 h-6" />
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteCard(card);
                            }}
                            type="button"
                            className="p-2 bg-red-500 rounded-lg hover:bg-red-600 w-10 h-10 flex items-center justify-center"
                          >
                            <Trash2 className="w-5 h-5 text-white" />
                          </button>
                        </div>
                      </div>

                      {card.balance !== null && (
                        <div className="text-3xl font-semibold">
                          {card.balance.toLocaleString()}{" "}
                          <span className="text-lg">UZS</span>
                        </div>
                      )}

                      <div className="text-lg font-semibold">
                        {card?.number}
                      </div>
                      {!card.verify && (
                        <div className="text-xs bg-yellow-500/20 text-yellow-300 px-3 py-1.5 rounded-md font-medium">
                          {t("creditCards.pendingVerification")}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Add new card */}
            <button
              type="button"
              onClick={() => setIsAddCardDialogOpen(true)}
              className="aspect-[358/200] rounded-3xl border-2 border-dashed border-gray-300 hover:border-primary flex flex-col items-center justify-center gap-4"
            >
              <Plus className="w-10 h-10" />
              <span>{t("creditCards.addNewCard")}</span>
            </button>
          </div>
        )}

        <AddCardDialog
          open={isAddCardDialogOpen}
          onOpenChange={setIsAddCardDialogOpen}
        />
        <EditCardDialog
          open={isEditCardDialogOpen}
          onOpenChange={setIsEditCardDialogOpen}
          card={selectedCard}
        />
        <VerifyCardDialog
          open={isVerifyCardDialogOpen}
          onOpenChange={setIsVerifyCardDialogOpen}
          card={selectedCard}
        />

        <TopUpDialog
          open={isTopUpDialogOpen}
          onOpenChange={setIsTopUpDialogOpen}
          onSuccess={() => toast.success(t("payment.success.initiated"))}
        />

        <AlertDialog
          open={isDeleteDialogOpen}
          onOpenChange={setIsDeleteDialogOpen}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {t("creditCards.deleteCardTitle")}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {t("creditCards.deleteCardDescription", {
                  cardName: selectedCard?.name,
                })}
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDeleteCard}
                className="bg-red-600"
              >
                {t("common.delete")}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </PageWrapper>
  );
}
