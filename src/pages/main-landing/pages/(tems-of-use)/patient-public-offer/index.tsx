/** @format */
import { MoveRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";

export default function PatientPublicOffer() {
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
            <BreadcrumbLink href="/terms-of-use/patient-public-offer">
              {t("layout.footer.patients-public-offer")}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-2xl font-semibold">
        {t("landing-parts.terms-of-use.patient-public-offer.title")}
      </h1>

      <div className="flex flex-col gap-6 text-foreground leading-relaxed">
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.introduction.readCarefully"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.introduction.agreementTitle"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.introduction.legalStatus"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.introduction.parties"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.introduction.publication"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.introduction.acceptance"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.introduction.conclusion"
          )}
        </p>

        <h2 className="text-xl font-medium mt-8">
          {t(
            "landing-parts.terms-of-use.patient-public-offer.userObligations.title"
          )}
        </h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.userObligations.capacity"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.userObligations.dataAccuracy"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.userObligations.commercialRisks"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.userObligations.ageRestrictions"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.userObligations.respectfulTreatment"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.userObligations.speechEtiquette"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.userObligations.dressCode"
            )}
          </li>
        </ul>

        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.serviceProvision.informedConsent"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.serviceProvision.anonymousConsultation"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.serviceProvision.communicationConsent"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.serviceProvision.offerChanges"
          )}
        </p>

        <h2 className="text-xl font-medium mt-8">
          {t(
            "landing-parts.terms-of-use.patient-public-offer.definitions.title"
          )}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.definitions.intro"
          )}
        </p>
        <ul className="list-disc ml-6 space-y-2">
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.definitions.telemedicineService"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.definitions.service"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.definitions.patient"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.definitions.user"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.definitions.doctor"
            )}
          </li>
        </ul>

        <h2 className="text-xl font-medium mt-8">
          {t("landing-parts.terms-of-use.patient-public-offer.subject.title")}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.subject.mainObligation"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.subject.serviceDelivery"
          )}
        </p>

        <h2 className="text-xl font-medium mt-8">
          {t(
            "landing-parts.terms-of-use.patient-public-offer.serviceConditions.title"
          )}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.serviceConditions.registration"
          )}
        </p>

        <h2 className="text-xl font-medium mt-8">
          {t(
            "landing-parts.terms-of-use.patient-public-offer.technicalIssues.title"
          )}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.technicalIssues.requirements"
          )}
        </p>

        <h2 className="text-xl font-medium mt-8">
          {t("landing-parts.terms-of-use.patient-public-offer.pricing.title")}
        </h2>
        <p>
          {t("landing-parts.terms-of-use.patient-public-offer.pricing.cost")}
        </p>

        <h2 className="text-xl font-medium mt-8">
          {t(
            "landing-parts.terms-of-use.patient-public-offer.rightsAndDuties.title"
          )}
        </h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.rightsAndDuties.plusmedObligations"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.rightsAndDuties.plusmedRights"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.rightsAndDuties.userObligations"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.patient-public-offer.rightsAndDuties.userRights"
            )}
          </li>
        </ul>

        <h2 className="text-xl font-medium mt-8">
          {t(
            "landing-parts.terms-of-use.patient-public-offer.confidentiality.title"
          )}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.confidentiality.obligation"
          )}
        </p>

        <h2 className="text-xl font-medium mt-8">
          {t("landing-parts.terms-of-use.patient-public-offer.liability.title")}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.liability.doctorLiability"
          )}
        </p>

        <h2 className="text-xl font-medium mt-8">
          {t(
            "landing-parts.terms-of-use.patient-public-offer.forceMajeure.title"
          )}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.forceMajeure.definition"
          )}
        </p>

        <h2 className="text-xl font-medium mt-8">
          {t(
            "landing-parts.terms-of-use.patient-public-offer.otherConditions.title"
          )}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.patient-public-offer.otherConditions.contractNature"
          )}
        </p>
      </div>
    </div>
  );
}
