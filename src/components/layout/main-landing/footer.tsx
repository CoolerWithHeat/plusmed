/** @format */

import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { LogoSecondary } from "@/components/common/logo";
import { AppStore } from "@/components/icons/brand-icons/app-store";
import Facebook from "@/components/icons/brand-icons/facebook";
import Instagram from "@/components/icons/brand-icons/instagram";
import { PlayMarket } from "@/components/icons/brand-icons/playmarket";
import TelegramIcon from "@/components/icons/brand-icons/telegram";
import ChatIcon from "@/components/icons/chat";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className=" bg-[hsl(350,79%,45%)] text-white dark:bg-[hsl(350,77%,21%)]">
      <div className="container pt-10 md:pt-8 lg:pt-10 mx-auto space-y-6 sm:space-y-4">
        <div className="border-t border-red-500 hidden sm:block" />
        <div className="pb-2">
          <LogoSecondary />
        </div>
        <div className="flex flex-col sm:flex-col md:grid md:grid-cols-2 lg:flex lg:flex-row justify-between gap-6 sm:gap-8 md:gap-6 lg:gap-8 mb-3">
          <div className="md:flex flex-col lg:col-span-1">
            <div className="mb-4">
              <p className="text-sm font-semibold mb-1">
                {t("layout.footer.mail")}:
              </p>
              <a
                href="mailto:info@plusmed.uz"
                className="text-sm md:text-sm lg:text-base hover:underline break-all"
              >
                info@plusmed.uz
              </a>
            </div>

            <div className="mb-4 md:mb-3">
              <p className="text-sm md:text-sm lg:text-base font-semibold mb-1">
                {t("layout.footer.technical-support")}:
              </p>
              <p className="text-sm md:text-sm lg:text-base">
                +998 99 895 03 03, +999 99 115 04 24
              </p>
            </div>

            <div className="mb-4 md:mb-3">
              <p className="text-sm md:text-sm lg:text-base font-semibold mb-1">
                {t("layout.footer.address")}:
              </p>
              <p className="text-sm md:text-sm lg:text-base w-full md:max-w-sm lg:w-80">
                {t("layout.footer.address-description")}
              </p>
            </div>

            <div>
              <p className="text-sm md:text-sm lg:text-base font-semibold mb-1">
                {t("layout.footer.working-hours")}:
              </p>
              <p className="text-sm md:text-sm lg:text-base">
                {t("layout.footer.weekdays")}, 09:00-18:00
              </p>
            </div>
          </div>

          <div className="sm:hidden text-center px-4 mb-4">
            <p className="text-xs leading-relaxed">
              {t("layout.footer.description")}
            </p>
          </div>

          <div className="space-y-2 sm:space-y-3 md:space-y-2 lg:space-y-3 text-center sm:text-left md:text-left">
            <h3 className="text-lg sm:text-lg md:text-base lg:text-lg font-bold font-montserrat">
              {t("layout.footer.navigation-1-subtitle")}
            </h3>
            <ul className="space-y-2 sm:space-y-3 md:space-y-2 lg:space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.main-page")}
                </Link>
              </li>
              <li>
                <Link
                  to="/auth/login"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.login")}
                </Link>
              </li>
              <li>
                <Link
                  to="/contacts"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.contacts")}
                </Link>
              </li>
              <li>
                <Link
                  to="/company-registration"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.company-registration")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2 sm:space-y-3 md:space-y-2 lg:space-y-3 text-center sm:text-left md:text-left">
            <h3 className="text-lg sm:text-lg md:text-base lg:text-lg font-bold font-montserrat">
              {" "}
              {t("layout.footer.navigation-2-subtitle")}
            </h3>
            <ul className="space-y-2 sm:space-y-3 md:space-y-2 lg:space-y-3">
              <li>
                <Link
                  to="/specialists"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.doctors")}
                </Link>
              </li>
              <li>
                <Link
                  to="/pharmacies"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.pharmacies")}
                </Link>
              </li>
              <li>
                <Link
                  to="/clinics"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.clinics")}
                </Link>
              </li>
              <li>
                <Link
                  to="/medicines"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.medicines")}
                </Link>
              </li>
              <li>
                <Link
                  to="/symptoms"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.symptoms")}
                </Link>
              </li>
              <li>
                <Link
                  to="/treatments"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.treatments")}
                </Link>
              </li>
              <li>
                <Link
                  to="/news"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.news")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2 sm:space-y-3 md:space-y-2 lg:space-y-3 text-center sm:text-left md:text-left">
            <h3 className="text-lg sm:text-lg md:text-base lg:text-lg font-bold font-montserrat">
              {t("layout.footer.navigation-3-subtitle")}
            </h3>
            <ul className="space-y-2 sm:space-y-3 md:space-y-2 lg:space-y-3">
              <li>
                <Link
                  to="/terms-of-use/privacy-policy"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.privacy-policy")}
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-of-use/doctors-public-offer"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.doctors-public-offer")}
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-of-use/patient-public-offer"
                  className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors"
                >
                  {t("layout.footer.patients-public-offer")}
                </Link>
              </li>
            </ul>

            <div className="pt-2 sm:pt-2 md:pt-3 lg:pt-2">
              <div className="space-y-4 md:space-y-2 lg:space-y-3 flex flex-col items-center sm:items-start md:items-start w-full">
                <Link
                  to={"https://apps.apple.com/uz/app/plusmed/id6753886166"}
                  target="_blank"
                  rel="noopener noreferrer"
                  type="button"
                  className="w-full h-12 md:h-11 lg:h-12 border border-white rounded-xl px-4 py-2 flex items-center justify-center gap-2 hover:bg-red-500 transition-all duration-200"
                >
                  <AppStore fill="white" />
                  <span className="text-sm sm:text-sm md:text-sm lg:text-base font-semibold">
                    AppStore
                  </span>
                </Link>

                <Link
                  to={
                    "https://play.google.com/store/apps/details?id=com.xmed_2"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  type="button"
                  className="w-full h-12 md:h-11 lg:h-12 border border-white rounded-xl px-4 py-2 flex items-center justify-center gap-2 hover:bg-red-500 transition-all duration-200"
                >
                  <PlayMarket fill="white" />
                  <span className="text-sm sm:text-sm md:text-sm lg:text-base font-semibold">
                    PlayMarket
                  </span>
                </Link>
                <div className="flex gap-3 md:gap-3 lg:gap-3 flex-wrap justify-center sm:justify-start md:justify-start">
                  <Link
                    to={`mailto:info@plusmed.uz`}
                    target="_blank"
                    rel="nofollow noreferrer"
                    className="flex items-center justify-center w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition bg-white/90 "
                    aria-label="Email"
                  >
                    <ChatIcon />
                  </Link>
                  <Link
                    to="https://t.me/plusmed_uz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition bg-white/90"
                    aria-label="Chat"
                  >
                    <TelegramIcon />
                  </Link>
                  <Link
                    to="https://www.facebook.com/xmedonline/?ref=pages_you_manage"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition bg-white/90"
                    aria-label="Facebook"
                  >
                    <Facebook />
                  </Link>
                  <Link
                    to="https://www.instagram.com/plusmed.uz?igsh=cHg1bjR6azY2ZGt4&utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition bg-white/90"
                    aria-label="Instagram"
                  >
                    <Instagram />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-full items-center sm:items-start gap-4 md:gap-4 lg:gap-0 md:flex-col lg:flex-row lg:justify-between">
          <p className="hidden sm:block text-xs md:text-xs lg:text-sm text-red-100 mb-0 md:mb-0 lg:mb-4 max-w-full md:max-w-full lg:max-w-2xl text-center sm:text-left md:text-left">
            {t("layout.footer.description")}
          </p>
        </div>

        <div className="pt-4 md:pt-5 lg:pt-6">
          <div className="border-t border-red-500 mt-4 md:mt-5 lg:mt-6"></div>
        </div>
      </div>
      <p className="text-center text-xs md:text-xs lg:text-sm text-red-100 py-4">
        © 2025 MCHJ «UNITX». {t("layout.footer.copyright")}
      </p>
    </footer>
  );
}
