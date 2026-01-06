import { MoveRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";

export default function PrivacyPolicy() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto flex flex-col gap-6 py-6 mb-20">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="text-sm text-foreground">
            <BreadcrumbLink href="/">
              {t("navigationLinks.home")}
            </BreadcrumbLink>
          </BreadcrumbItem>

          <MoveRight size={12} />

          <BreadcrumbItem className="text-sm text-foreground">
            <BreadcrumbLink href="/privacy-policy">
              {t("landing-parts.terms-of-use.privacyPolicy.breadcrumb")}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-2xl font-semibold">
        {t("landing-parts.terms-of-use.privacyPolicy.title")}
      </h1>

      <div className="flex flex-col gap-4 text-foreground leading-relaxed">
        <p>{t("landing-parts.terms-of-use.privacyPolicy.intro.paragraph1")}</p>
        <p>{t("landing-parts.terms-of-use.privacyPolicy.intro.paragraph2")}</p>

        <p>{t("landing-parts.terms-of-use.privacyPolicy.intro.paragraph3")}</p>

        <p>{t("landing-parts.terms-of-use.privacyPolicy.intro.paragraph4")}</p>

        <h2 className="text-xl font-medium mt-4">
          {t("landing-parts.terms-of-use.privacyPolicy.section1.title")}
        </h2>

        <p>{t("landing-parts.terms-of-use.privacyPolicy.section1.intro")}</p>

        <h3 className="text-lg font-medium mt-3">
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.title"
          )}
        </h3>

        <ul className="list-disc ml-6 space-y-1">
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.items.0"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.items.1"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.items.2"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.items.3"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.items.4"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.items.5"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.items.6"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.items.7"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.identifiers.items.8"
            )}
          </li>
        </ul>

        <h3 className="text-lg font-medium mt-3">
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.geolocation.title"
          )}
        </h3>

        <p>
          <strong>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.geolocation.general.label"
            )}
          </strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.geolocation.general.text"
          )}
        </p>

        <p>
          <strong>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.geolocation.gps.label"
            )}
          </strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.geolocation.gps.text"
          )}
        </p>

        <h3 className="text-lg font-medium mt-3">
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.purchases.title"
          )}
        </h3>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.purchases.text"
          )}
        </p>

        <p>
          {t("landing-parts.terms-of-use.privacyPolicy.section1.autoCollected")}
        </p>

        <ul className="list-disc ml-6 space-y-1">
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.autoCollectedItems.0"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.autoCollectedItems.1"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.autoCollectedItems.2"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.autoCollectedItems.3"
            )}
          </li>
        </ul>

        <h3 className="text-lg font-medium mt-3">
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.howWeUse.title"
          )}
        </h3>

        <p>
          {t("landing-parts.terms-of-use.privacyPolicy.section1.howWeUse.text")}
        </p>
        <h3 className="text-lg font-medium mt-3">
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.authentication.title"
          )}
        </h3>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.authentication.intro"
          )}

          <ul className="list-disc ml-6 space-y-1">
            <li>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section1.authentication.items.0"
              )}
            </li>
            <li>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section1.authentication.items.1"
              )}
            </li>
            <li>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section1.authentication.items.2"
              )}
            </li>
          </ul>
        </p>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.authentication.dataUsed"
          )}
        </p>

        <h3 className="text-lg font-medium mt-3">
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.title"
          )}
        </h3>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.intro"
          )}
        </p>

        <ul className="list-disc ml-6 space-y-1">
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.items.0"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.items.1"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.items.2"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.items.3"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.items.4"
            )}
          </li>
        </ul>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.visibleInfo"
          )}
        </p>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.defaultSettings"
          )}
        </p>

        <ul className="list-disc ml-6 space-y-1">
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.visibleItems.0"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.visibleItems.1"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.visibleItems.2"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.visibleItems.3"
            )}
          </li>
        </ul>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.doctorVisibility"
          )}
        </p>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.contactNotification"
          )}
        </p>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.publicMessages"
          )}
        </p>

        <p>
          <strong>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.addressBookAccess.title"
            )}
          </strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section1.serviceProvision.addressBookAccess.text"
          )}
        </p>

        <h2 className="text-xl font-medium mt-4">
          {t("landing-parts.terms-of-use.privacyPolicy.section2.title")}
        </h2>

        <p>
          {t("landing-parts.terms-of-use.privacyPolicy.section2.paragraph1")}
        </p>

        <p>
          {t("landing-parts.terms-of-use.privacyPolicy.section2.paragraph2")}
        </p>

        <h3 className="text-lg font-medium mt-3">
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section2.permissions.title"
          )}
        </h3>

        <p>
          <strong>2.1</strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item1"
          )}
        </p>

        <p>
          <strong>2.2</strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item2"
          )}
        </p>

        <p>
          <strong>2.3</strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.intro"
          )}
        </p>

        <ul className="list-disc ml-6 space-y-1">
          <li>
            <strong>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.0.title"
              )}
            </strong>{" "}
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.0.text"
            )}
          </li>
          <li>
            <strong>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.1.title"
              )}
            </strong>{" "}
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.1.text"
            )}
          </li>
          <li>
            <strong>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.2.title"
              )}
            </strong>{" "}
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.2.text"
            )}
          </li>
          <li>
            <strong>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.3.title"
              )}
            </strong>{" "}
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.3.text"
            )}
          </li>
          <li>
            <strong>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.4.title"
              )}
            </strong>{" "}
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.4.text"
            )}
          </li>
          <li>
            <strong>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.5.title"
              )}
            </strong>{" "}
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.5.text"
            )}
          </li>
          <li>
            <strong>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.6.title"
              )}
            </strong>{" "}
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.6.text"
            )}
          </li>
          <li>
            <strong>
              {t(
                "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.7.title"
              )}
            </strong>{" "}
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.androidPermissions.7.text"
            )}
          </li>
        </ul>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section2.permissions.item3.googleAuth"
          )}
        </p>
        <h2 className="text-xl font-medium mt-4">
          {t("landing-parts.terms-of-use.privacyPolicy.section3.title")}
        </h2>

        <p>
          <strong>3.1</strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section3.paragraph1.intro"
          )}
        </p>

        <ul className="list-disc ml-6 space-y-1">
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section3.paragraph1.items.0"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section3.paragraph1.items.1"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section3.paragraph1.items.2"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section3.paragraph1.items.3"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section3.paragraph1.items.4"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section3.paragraph1.items.5"
            )}
          </li>
        </ul>

        <p>
          <strong>3.2</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section3.paragraph2")}
        </p>

        <p>
          <strong>3.3</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section3.paragraph3")}
        </p>

        <p>
          <strong>3.4</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section3.paragraph4")}
        </p>

        <p>
          <strong>3.5</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section3.paragraph5")}
        </p>

        <p>
          <strong>3.6</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section3.paragraph6")}
        </p>

        <p>
          <strong>3.7</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section3.paragraph7")}
        </p>

        <p>
          <strong>3.8</strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section3.paragraph8.intro"
          )}
        </p>

        <p>
          <strong>3.8.1.</strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section3.paragraph8.item1"
          )}
        </p>

        <p>
          <strong>3.8.2.</strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section3.paragraph8.item2"
          )}
        </p>

        <p>
          <strong>3.8.3.</strong>{" "}
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section3.paragraph8.item3"
          )}
        </p>

        <p>
          <strong>3.9</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section3.paragraph9")}
        </p>

        <h2 className="text-xl font-medium mt-4">
          {t("landing-parts.terms-of-use.privacyPolicy.section4.title")}
        </h2>

        <p>
          <strong>4.1</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section4.paragraph1")}
        </p>

        <p>
          <strong>4.2</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section4.paragraph2")}
        </p>

        <p>
          <strong>4.3</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section4.paragraph3")}
        </p>

        <p>
          <strong>4.4</strong>{" "}
          {t("landing-parts.terms-of-use.privacyPolicy.section4.paragraph4")}
        </p>

        <h2 className="text-xl font-medium mt-4">
          {t("landing-parts.terms-of-use.privacyPolicy.section5.title")}
        </h2>

        <p>{t("landing-parts.terms-of-use.privacyPolicy.section5.intro")}</p>

        <ul className="list-disc ml-6 space-y-1">
          <li>
            {t("landing-parts.terms-of-use.privacyPolicy.section5.rights.0")}
          </li>
          <li>
            {t("landing-parts.terms-of-use.privacyPolicy.section5.rights.1")}
          </li>
          <li>
            {t("landing-parts.terms-of-use.privacyPolicy.section5.rights.2")}
          </li>
        </ul>

        <p>{t("landing-parts.terms-of-use.privacyPolicy.section5.appeal")}</p>
        <h2 className="text-xl font-medium mt-4">
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section5.subsection1.title"
          )}
        </h2>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section5.subsection1.paragraph1"
          )}
        </p>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section5.subsection1.paragraph2"
          )}
        </p>

        <ul className="list-disc ml-6 space-y-1">
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section5.subsection1.recommendations.0"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section5.subsection1.recommendations.1"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.privacyPolicy.section5.subsection1.recommendations.2"
            )}
          </li>
        </ul>

        <p>
          {t(
            "landing-parts.terms-of-use.privacyPolicy.section5.subsection1.paragraph3"
          )}
        </p>

        <p className="mt-4">
          {t("landing-parts.terms-of-use.privacyPolicy.section5.contactInfo")}
        </p>
      </div>
    </div>
  );
}
