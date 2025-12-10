import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { LogoSecondary } from "@/components/common/logo";
import { AppStore } from "@/components/icons/app-store";
import { PlayMarket } from "@/components/icons/playmarket";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-primary text-white">
      <div className="container py-10 md:py-12 lg:py-16 mx-auto space-y-6 sm:space-y-4">
        <div className="border-t border-red-500 hidden sm:block"></div>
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
                href="mailto:info@medplus.uz"
                className="text-sm md:text-sm lg:text-base hover:underline break-all"
              >
                info@medplus.uz
              </a>
            </div>

            <div className="mb-4 md:mb-3">
              <p className="text-sm md:text-sm lg:text-base font-semibold mb-1">
                {t("layout.footer.technical-support")}:
              </p>
              <p className="text-sm md:text-sm lg:text-base">+998 99 895 03 03, +999 99 115 04 24</p>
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

          {/* Description text - only visible on mobile */}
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
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.main-page")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.login")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.contacts")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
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
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.doctors")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.pharmacies")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.clinics")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.medicines")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.symptoms")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.treatments")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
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
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.privacy-policy")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.doctors-public-offer")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm sm:text-sm md:text-sm lg:text-base hover:underline transition-colors">
                  {t("layout.footer.patients-public-offer")}
                </Link>
              </li>
            </ul>

            <div className="pt-2 sm:pt-2 md:pt-3 lg:pt-2">
              <div className="space-y-3 md:space-y-2 lg:space-y-3 flex flex-col items-center sm:items-start md:items-start">
                <button
                  type="button"
                  className="w-full sm:w-300 md:w-full lg:w-72 h-12 md:h-11 lg:h-12 border border-white rounded-xl px-4 py-2 flex items-center justify-center gap-2 hover:bg-red-500 transition-all duration-200"
                >
                  <AppStore fill="white" />
                  <span className="text-sm sm:text-sm md:text-sm lg:text-base font-semibold">
                    AppStore
                  </span>
                </button>

                <button
                  type="button"
                  className="w-full sm:w-300 md:w-full lg:w-72 h-12 md:h-11 lg:h-12 border border-white rounded-xl px-4 py-2 flex items-center justify-center gap-2 hover:bg-red-500 transition-all duration-200"
                >
                  <PlayMarket fill="white" />
                  <span className="text-sm sm:text-sm md:text-sm lg:text-base font-semibold">
                    PlayMarket
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-full items-center sm:items-start gap-4 md:gap-4 lg:gap-0 md:flex-col lg:flex-row lg:justify-between">
          <p className="hidden sm:block text-xs md:text-xs lg:text-sm text-red-100 mb-0 md:mb-0 lg:mb-4 max-w-full md:max-w-full lg:max-w-2xl text-center sm:text-left md:text-left">
            {t("layout.footer.description")}
          </p>
          <div className="flex gap-3 md:gap-3 lg:gap-3 flex-wrap justify-center sm:justify-start md:justify-start">
            <Link
              to="https://t.me/plusmed_uz"
              className="flex items-center justify-center bg-background w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition"
              aria-label="Chat"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
              </svg>
            </Link>
            <Link
              to="#"
              className="flex items-center justify-center bg-background w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition"
              aria-label="X"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.165-6.75-5.91 6.75h-3.308l7.73-8.835L2.552 2.25h6.756l4.967 6.547z" />
              </svg>
            </Link>
            <Link
              to="#"
              className="flex items-center justify-center bg-background w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition"
              aria-label="Facebook"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </Link>
            <Link
              to="https://www.instagram.com/plusmed.uz?igsh=cHg1bjR6azY2ZGt4&utm_source=qr"
              className="flex items-center justify-center bg-background w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069-3.204 0-3.584-.012-4.849-.069-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                <path d="M5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
              </svg>
            </Link>
            <Link
              to="#"
              className="flex items-center justify-center bg-background w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition"
              aria-label="YouTube"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </Link>
            <Link
              to="#"
              className="flex items-center justify-center bg-background w-10 h-10 text-red-600 rounded-full hover:bg-red-100 transition"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.586s.046-8.827 0-9.745h3.586v1.381c.43-.664 1.201-1.61 2.929-1.61 2.142 0 3.744 1.395 3.744 4.393v5.581zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.71 0-.955.77-1.71 1.958-1.71 1.187 0 1.915.755 1.937 1.71 0 .952-.75 1.71-1.98 1.71zm1.946 11.597H3.392V9.707h3.891v10.745zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="pt-4 md:pt-5 lg:pt-6">
          <div className="border-t border-red-500 mt-4 md:mt-5 lg:mt-6"></div>
        </div>
        <div>
          <p className="text-center text-xs md:text-xs lg:text-sm text-red-100">
            © 2025 MCHJ «Tenzosoft». {t("layout.footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
