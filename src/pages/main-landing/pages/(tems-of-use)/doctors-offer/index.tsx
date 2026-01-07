import { MoveRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";

export default function DoctorsPublicOffer() {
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
            <BreadcrumbLink href="/specialists">
              {t("layout.footer.doctors-public-offer")}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-2xl font-semibold">
        {t("layout.footer.doctors-public-offer")}
      </h1>
      <div className="flex flex-col gap-4 text-foreground leading-relaxed">
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.intro.readCarefully"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.intro.disagreeAdvice"
          )}
        </p>
        <p className="font-semibold">
          {t("landing-parts.terms-of-use.doctors-offer.offer.intro.title")}
        </p>
        <p>
          {t("landing-parts.terms-of-use.doctors-offer.offer.intro.purpose")}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.intro.legalStatus"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.intro.companyInfo"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.intro.publicationInfo"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.intro.lawReference"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.intro.acceptanceDefinition"
          )}
        </p>

        <h2 className="text-xl font-medium mt-4">
          {t("landing-parts.terms-of-use.doctors-offer.offer.subject.title")}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.subject.obligation"
          )}
        </p>

        <h2 className="text-xl font-medium mt-4">
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.applicant.title"
          )}
        </h2>
        <ul className="list-disc ml-6 space-y-1">
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.applicant.readOffer"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.applicant.accurateInfo"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.applicant.consentToProcessing"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.applicant.uploadDocuments"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.applicant.dismissalNotice"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.applicant.workplaceUpdate"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.applicant.specialistStatus"
            )}
          </li>
        </ul>

        <h2 className="text-xl font-medium mt-4">
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.company.title"
          )}
        </h2>
        <ul className="list-disc ml-6 space-y-1">
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.company.processData"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.company.notifyDecision"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.company.rightToRefuse"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.company.notResponsible"
            )}
          </li>
          <li>
            {t(
              "landing-parts.terms-of-use.doctors-offer.offer.rightsAndDuties.company.approveApplicant"
            )}
          </li>
        </ul>

        <h2 className="text-xl font-medium mt-4">
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.confidentiality.title"
          )}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.confidentiality.keepSecret"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.confidentiality.thirdPartyTransfer"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.confidentiality.mutualConfidentiality"
          )}
        </p>

        <h2 className="text-xl font-medium mt-4">
          {t("landing-parts.terms-of-use.doctors-offer.offer.liability.title")}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.liability.lawReference"
          )}
        </p>

        <h2 className="text-xl font-medium mt-4">
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.forceMajeure.title"
          )}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.forceMajeure.definition"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.forceMajeure.delay"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.forceMajeure.notice"
          )}
        </p>

        <h2 className="text-xl font-medium mt-4">
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.otherConditions.title"
          )}
        </h2>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.otherConditions.publicContract"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.otherConditions.conclusionProcedure"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.otherConditions.duration"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.otherConditions.attachments"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.otherConditions.disputeNegotiation"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.otherConditions.courtProcedure"
          )}
        </p>
        <p>
          {t(
            "landing-parts.terms-of-use.doctors-offer.offer.otherConditions.claimPeriod"
          )}
        </p>
      </div>
    </div>
  );
}
