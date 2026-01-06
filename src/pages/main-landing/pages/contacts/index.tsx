import { Clock, Info, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import CommonMap from "@/components/common/maps/common-map";
import PageWrapper from "@/components/common/page-wrapper";
import { Card } from "@/components/ui/card";
import { mapConfig } from "@/config/map-config";

export default function Contacsts() {
  const { t } = useTranslation();

  return (
    <PageWrapper className="min-h-screen bg-background mb-20">
      <div className="mx-auto max-w-7xl px-4  sm:px-6 lg:px-8">
        <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <a href="/" className="hover:text-foreground transition-colors">
            {t("contacts-page.breadcrumb.home")}
          </a>
          <span>→</span>
          <span className="text-foreground">
            {t("contacts-page.breadcrumb.contacts")}
          </span>
        </nav>

        <h1 className="mb-8 text-3xl font-semibold text-foreground">
          {t("contacts-page.title")}
        </h1>

        <div className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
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
                <h3 className="mb-1 font-semibold text-foreground">
                  {t("contacts-page.info.address.title")}
                </h3>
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
                <h3 className="mb-1 font-semibold text-foreground">
                  {t("contacts-page.info.phone.title")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  +998 99 895 03 03
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
                <Mail className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-foreground">
                  {t("contacts-page.info.email.title")}
                </h3>
                <p className="text-sm text-muted-foreground">info@xmed.uz</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-foreground">
                  {t("contacts-page.info.working-hours.title")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t("contacts-page.info.working-hours.value")}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
                <Info className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="space-y-1 text-sm">
                  <p className="font-medium text-foreground">
                    {t("contacts-page.info.company.title")}
                  </p>
                  <p className="text-muted-foreground">
                    {t("contacts-page.info.company.account")}
                  </p>
                  <p className="text-muted-foreground">
                    {t("contacts-page.info.company.bank")}
                  </p>
                  <p className="text-muted-foreground">
                    {t("contacts-page.info.company.mfo-inn")}
                  </p>
                  <p className="text-muted-foreground">
                    {t("contacts-page.info.company.oked")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card className="h-400 overflow-hidden p-0">
            <CommonMap
              width="100%"
              height="100%"
              center={mapConfig.officeCoordinates}
              placeMark={mapConfig.officeCoordinates}
            />
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
}
