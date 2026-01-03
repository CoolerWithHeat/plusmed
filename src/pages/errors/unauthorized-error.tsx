import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PageWrapper from "@/components/common/page-wrapper";
import { Button } from "@/components/ui/button";

export default function UnauthorisedError() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <PageWrapper className="h-svh">
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
        <h1 className="text-[7rem] leading-tight font-bold">401</h1>
        <span className="font-medium">{t("errors.unauthorized.title")}</span>
        <p className="text-muted-foreground text-center">
          {t("errors.unauthorized.description")}
        </p>
        <div className="mt-6 flex gap-4">
          <Button variant="outline" onClick={() => navigate(-1)}>
            {t("errors.unauthorized.goBack")}
          </Button>
          <Button onClick={() => navigate("/")}>
            {t("errors.unauthorized.backToHome")}
          </Button>
        </div>
      </div>
    </PageWrapper>
  );
}
