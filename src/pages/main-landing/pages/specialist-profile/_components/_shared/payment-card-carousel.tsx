import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import CardIcon from "@/components/icons/card-icon";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { userCards } from "@/mock-data";
import { replacerText } from "@/utils/replacer-text";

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
  defaultCard?: 0 | 1;
  removed?: 0 | 1;

  cardType?: string;
  cardTypeImage?: string;
  image?: string;

  isExpired?: boolean;
  verify?: boolean;
}


interface PaymentCardCarouselProps {
  totalCost?: number;
  onTopUp?: () => void;
  carouselApi?: CarouselApi;
  setCarouselApi?: (api: CarouselApi) => void;
  currentSlide?: number;
  onSlideChange?: (index: number) => void;
  cards?: ICard[];
  className?: string;
}

export function PaymentCardCarousel({
  totalCost = 0,
  onTopUp,
  carouselApi,
  setCarouselApi,
  currentSlide = 0,
  onSlideChange,
  cards = userCards,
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
        <CarouselContent className="-ml-2 h-[200px]">
          {cards.map((card) => (
            <CarouselItem key={card.id} className="pl-2">
              <PaymentCard
                card={card}
                totalCost={totalCost}
                onTopUp={onTopUp}
              />
            </CarouselItem>
          ))}
          <CarouselItem className="pl-2">
            <AddNewCardButton
              onClick={() => navigate("/dashboard/credit-cards")}
            />
          </CarouselItem>
        </CarouselContent>
      </Carousel>

      <div className="flex justify-center gap-2">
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
  totalCost?: number;
  onTopUp?: () => void;
}

export function PaymentCard({
  card,
  totalCost = 0,
  onTopUp,
}: PaymentCardProps) {
  const { t } = useTranslation();

  return (
    <div className="select-none relative rounded-2xl p-5 text-white min-h-44 w-full">
      <div className="absolute inset-0">
        <CardIcon className="w-full h-full rounded-sm" />
      </div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex justify-between items-start flex-1">
          <div>
            {onTopUp && (
              <Button
                type="button"
                onClick={onTopUp}
                className="!bg-background hover:!bg-background/80 text-gray-900 dark:text-gray-300 rounded-lg px-4 py-2 text-sm font-semibold font-montserrat mb-3"
              >
                {t("landing-parts.doctor-profile.top-up")}
              </Button>
            )}
            <p className="text-xs opacity-70">
              {t("landing-parts.doctor-profile.call-dialog.total-balance")}
            </p>
            <p className="text-md font-md font-montserrat mt-1">
              {card?.balance?.toLocaleString()} UZS
            </p>
            {card?.balance && card.balance < totalCost ? (
              <p className="text-xs text-yellow-300 mt-1">
                {t("landing-parts.doctor-profile.insufficient-balance")}
              </p>
            ) : null}
          </div>
        </div>

        <p className="text-sm opacity-80 mt-auto">{replacerText({ text: card?.name as string })}</p>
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
      className="w-full bg-gray-100 dark:bg-gray-800 rounded-2xl p-5 min-h-44 flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 hover:border-primary transition-all cursor-pointer"
    >
      <p className="text-primary dark:text-primary/90 font-medium font-montserrat text-lg">
        {t("landing-parts.doctor-profile.call-dialog.add-new-card")}
      </p>
    </button>
  );
}
