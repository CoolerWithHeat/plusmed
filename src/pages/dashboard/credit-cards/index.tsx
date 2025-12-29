import { Pencil2Icon } from "@radix-ui/react-icons";
import { Copy, Loader2, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import PageWrapper from "@/components/common/page-wrapper";
import { TopUpDialog } from "@/components/common/transfer-money-modal";
import CardIcon from "@/components/icons/card-icon";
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
import { useClipboard } from "@/hooks/use-copy";
import { cn, formatNumberWithSpace } from "@/lib/utils";
import { type CreditCard, CreditCardsAPI } from "@/services/credit-cards";
import { AddCardDialog } from "./_components/add-card-dialog";
import { EditCardDialog } from "./_components/edit-card-dialog";
import { VerifyCardDialog } from "./_components/verify-card-dialog";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";

export default function CreditsCardsPage() {
  const { t } = useTranslation();
  const { copyToClipboard, isCopied } = useClipboard();
  const [isAddCardDialogOpen, setIsAddCardDialogOpen] = useState(false);
  const [isEditCardDialogOpen, setIsEditCardDialogOpen] = useState(false);
  const [isVerifyCardDialogOpen, setIsVerifyCardDialogOpen] = useState(false);
  const [isTopUpDialogOpen, setIsTopUpDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState<CreditCard | null>(null);

  const creditCardsApi = new CreditCardsAPI();
  const { data: cardsResponse, isLoading } = creditCardsApi.useGetCardsList();
  const removeCardMutation = creditCardsApi.useRemoveCard();
  const cards = cardsResponse?.data || [];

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

  function getImagePath(url: string): string {
    const fileName = url.split("/").pop();
    return fileName ? `/images/card_type_images/${fileName}` : "";
  }

  return (
    <PageWrapper className="space-y-6 ">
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
          <h1 className="text-2xl font-semibold mb-2">
            {t("navigationLinks.credits-cards")}
          </h1>
          <p className="text-muted-foreground">{t("creditCards.manageCards")}</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Special Plusmed Card */}
            <div className="relative group max-w-xl">
              <div className="transition-transform duration-300 relative">
                <CardIcon className="w-full h-auto rounded-3xl" />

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
                      <div className="text-md opacity-90 mt-2">
                        PlusMedDiscount
                      </div>
                    </div>
                  </div>

                  {/* Bottom Section */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-mono tracking-wider">
                          1111 2963 6819 0616
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyToClipboard(
                              "1111296368190616",
                              t("creditCards.cardNumberCopied")
                            );
                          }}
                          className="hover:opacity-70 transition-opacity active:scale-95"
                          aria-label="Copy card number"
                        >
                          <Copy
                            className={`h-4 w-4 cursor-pointer ${isCopied ? "text-white" : ""
                              }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {cards.map((card) => {
              const imageURL = getImagePath(card.image);
              return (
                <div
                  key={card.id}
                  className={cn(
                    "relative group max-w-xl",
                    !card.verify && "cursor-pointer"
                  )}
                  onClick={(e) => {
                    if (!card.verify) {
                      e.preventDefault();
                      e.stopPropagation();
                      handleVerifyCard(card);
                    }
                  }}
                >
                  <div className="transition-transform duration-300 relative">
                    <img
                      src={imageURL}
                      alt={card.name}
                      className="w-full h-auto rounded-3xl object-cover aspect-[358/184]"
                    />

                    {/* Card Type Icon Overlay */}
                    {card.cardTypeImage && (
                      <img
                        src={card.cardTypeImage}
                        alt={`${card.cardType} icon`}
                        className="absolute top-4 right-4 w-12 h-12 object-contain"
                      />
                    )}

                    {/* Card Content Overlay */}
                    <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                      {/* Top Section */}
                      <div className="flex justify-between items-start">
                        <div className="text-white">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                              setIsTopUpDialogOpen(true);
                            }}
                            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
                          >
                            {t("creditCards.topUp")}
                          </button>
                          <div className="text-md opacity-90 mt-2">
                            {card.name}
                          </div>
                        </div>

                        {/* Action Icons */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditCard(card);
                            }}
                            className="hover:bg-gray-500/20 p-2 bg-gray-500/20 rounded-lg transition-colors"
                            aria-label={t("creditCards.edit")}
                          >
                            <Pencil2Icon className="w-6 h-6" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteCard(card);
                            }}
                            className="hover:bg-red-100 p-2 bg-red-400 rounded-lg transition-colors"
                            aria-label={t("creditCards.delete")}
                          >
                            <Trash2 className="h-5 w-5 text-white" />
                          </button>
                        </div>
                      </div>

                      {/* Bottom Section */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-base font-mono tracking-wider">
                              {formatNumberWithSpace(
                                Number(card.number),
                                "card"
                              ) || "****"}
                            </span>
                            {card.number && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copyToClipboard(
                                    card.number.replace(/\s/g, ""),
                                    t("creditCards.cardNumberCopied")
                                  );
                                }}
                                className="hover:opacity-70 transition-opacity active:scale-95"
                                aria-label="Copy card number"
                              >
                                <Copy
                                  className={`h-4 w-4 cursor-pointer ${isCopied ? "text-white" : ""
                                    }`}
                                />
                              </button>
                            )}
                          </div>
                          <span className="text-xs">{card.expireDate || ""}</span>
                        </div>
                        {!card.verify && (
                          <div className="text-xs bg-yellow-500/20 text-yellow-300 px-3 py-1.5 rounded-md font-medium">
                            {t("creditCards.pendingVerification")}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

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
          onSuccess={() => {
            toast.success(t("payment.success.initiated"));
            setIsTopUpDialogOpen(false);
          }}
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
                disabled={removeCardMutation.isPending}
                className="bg-red-600 hover:bg-red-700"
              >
                {removeCardMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  t("common.delete")
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </PageWrapper>
  );
}
