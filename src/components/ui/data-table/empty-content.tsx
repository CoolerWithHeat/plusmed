import { PackageOpen } from "lucide-react";
import type { FC, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../button";

interface Props {
  readonly empty?: {
    title?: string;
    subtitle?: string;
    icon?: ReactNode;
  };
}

export const EmptyContent: FC<Props> = ({ empty }) => {
  const { t } = useTranslation();
  return (
    <div
      className={
        "z-20 col-[1/2] space-y-2 border my-2 bg-background rounded-md row-[1/2] flex h-300 flex-col items-center justify-center text-center"
      }
    >
      {empty?.icon ? (
        empty?.icon
      ) : (
        <Button
          variant="outline"
          size="icon"
          type="button"
          className="z-20 my-2 h-14 w-14 rounded-full [&_svg:not([class*='size-'])]:size-6"
        >
          <PackageOpen />
        </Button>
      )}
      <h3 className="my-2 font-medium lg:text-lg text-base">
        {empty?.title ? empty?.title : t("emptyContent.noDataFound")}
      </h3>
      <p className="text-[hsl(200,16%,62%)] lg:text-base text-sm">
        {empty?.subtitle ? empty?.subtitle : t("emptyContent.noDataAdded")}
      </p>
    </div>
  );
};
