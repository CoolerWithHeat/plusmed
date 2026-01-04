import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Copy } from "lucide-react";
import { useClipboard } from "@/hooks/use-copy";
import { getCardsImagePath } from "@/pages/client-dashboard/credit-cards";

export interface UserCard {
  id: string;
  cardNumber: string;
  holderName: string;
  balance: number;
  currency: string;
  type?: string;
}

export interface ICard {
  id?: string;
  name?: string;
  owner?: string;
  number?: string;

  balance?: number;
  removed?: 0 | 1;

  cardType?: string;
  cardTypeImage?: string;
  image?: string;

  isExpired?: boolean;
  verify?: boolean;
  expireDate?: string;
}

interface PaymentCardCarouselProps {
  onTopUp?: () => void;
  carouselApi?: CarouselApi;
  setCarouselApi?: (api: CarouselApi) => void;
  currentSlide?: number;
  onSlideChange?: (index: number) => void;
  cards?: ICard[];
  className?: string;
}

export function PaymentCardCarousel({
  onTopUp,
  carouselApi,
  setCarouselApi,
  currentSlide = 0,
  onSlideChange,
  cards = [],
  className,
}: PaymentCardCarouselProps) {
  const navigate = useNavigate();

  return (
    <div className={className}>
      <Carousel
        setApi={setCarouselApi}
        className="w-full"
        opts={{ align: "start" }}
      >
        <CarouselContent className="-ml-2">
          {cards.map((card) => (
            <CarouselItem key={card.id} className="pl-2">
              <PaymentCard card={card} onTopUp={onTopUp} />
            </CarouselItem>
          ))}
          <CarouselItem className="pl-2">
            <AddNewCardButton
              onClick={() => navigate("/dashboard/credit-cards")}
            />
          </CarouselItem>
        </CarouselContent>
      </Carousel>

      <div className="flex justify-center gap-2 mt-4">
        {[...Array(cards.length + 1)].map((_, index) => (
          <button
            type="button"
            key={index}
            onClick={() => {
              carouselApi?.scrollTo(index);
              onSlideChange?.(index);
            }}
            className={cn(
              "w-2.5 h-2.5 rounded-full transition-all",
              currentSlide === index
                ? "bg-primary w-5"
                : "bg-gray-300 dark:bg-gray-600"
            )}
          />
        ))}
      </div>
    </div>
  );
}

interface PaymentCardProps {
  card: ICard;
  onTopUp?: () => void;
}

export function PaymentCard({ card, onTopUp }: PaymentCardProps) {
  const { t } = useTranslation();
  const { copyToClipboard, isCopied } = useClipboard();

  const imageURL = getCardsImagePath(card?.image);

  return (
    <div
      className={cn(
        "relative group max-w-xl",
        !card.verify && "cursor-pointer"
      )}
      onClick={(e) => {
        // if card is not verified, prevent default action
        if (!card.verify) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      <div className="transition-transform duration-300 relative">
        <img
          src={imageURL}
          alt={card.name}
          className="w-full h-auto rounded-3xl object-cover aspect-[358/184]"
        />

        {card.cardTypeImage && (
          <img
            src={card.cardTypeImage}
            alt={`${card.cardType} icon`}
            className="absolute top-4 right-4 w-12 h-12 object-contain"
          />
        )}

        <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
          <div className="flex justify-between items-start">
            <div className="text-white">
              {onTopUp && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onTopUp();
                  }}
                  className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
                >
                  {t("creditCards.topUp")}
                </button>
              )}
              <div className="text-md opacity-90 mt-2">{card.name}</div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base font-mono tracking-wider">
                  {card?.number}
                </span>
                {card.number && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard(
                        card.number?.replace(/\s/g, "") || "",
                        t("creditCards.cardNumberCopied")
                      );
                    }}
                    className="hover:opacity-70 transition-opacity active:scale-95"
                    aria-label="Copy card number"
                  >
                    <Copy
                      className={`h-4 w-4 cursor-pointer ${
                        isCopied ? "text-white" : ""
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
}

interface AddNewCardButtonProps {
  onClick?: () => void;
}

export function AddNewCardButton({ onClick }: AddNewCardButtonProps) {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full bg-gray-100 dark:bg-gray-800 rounded-3xl p-5 aspect-[358/184] flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 hover:border-primary transition-all cursor-pointer"
    >
      <p className="text-primary dark:text-primary/90 font-medium font-montserrat text-lg">
        {t("landing-parts.doctor-profile.call-dialog.add-new-card")}
      </p>
    </button>
  );
}
