import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="bg-red-600 text-white">
      <div className="border-t border-red-500">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-white rounded-full p-2">
                  <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                  </svg>
                </div>
                <span className="text-xl font-bold">medplus</span>
              </div>

              <div className="mb-4">
                <p className="text-sm font-semibold mb-1">Pochta:</p>
                <a href="mailto:info@medplus.uz" className="text-sm hover:underline">
                  info@medplus.uz
                </a>
              </div>

              <div className="mb-4">
                <p className="text-sm font-semibold mb-1">Texnik yordam:</p>
                <p className="text-sm">+998 99 895 03 03, +999 99 115 04 24</p>
              </div>

              <div className="mb-4">
                <p className="text-sm font-semibold mb-1">Manzil:</p>
                <p className="text-sm">
                  O'zbekiston, Toshkent shahri, Yashnobod tumani, Sarbon ko'chasi 1A, Mo'jal: Mehmonxona GARNET
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-1">Ish vaqti:</p>
                <p className="text-sm">Dush-Juma, 09:00-18:00</p>
              </div>
            </div>

            <div className="lg:col-span-1">
              <h3 className="text-lg font-bold mb-4">Navigatsiya</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Bosh sahifa
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Kirish
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Kontaktlar
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Kompaniyani ro'yxatdan o'tkazish
                  </Link>
                </li>
              </ul>
            </div>

            {/* Patient Services Column */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-bold mb-4">Bemor uchun</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Shifokorlar
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Dorixonalar
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Klinikalar
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Dorilar
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Simptomlar
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Muolajalar
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Yangilikllar
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-1">
              <h3 className="text-lg font-bold mb-4">Foydalanish qoidalari</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Maxfiylik siyosati
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Shifokor ommaviy ofertasi
                  </Link>
                </li>
                <li>
                  <Link to="#" className="text-sm hover:underline">
                    Bemor ommaviy ofertasi
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-1">
              <h3 className="text-lg font-bold mb-4 invisible">Apps</h3>
              <div className="space-y-3 mb-6">
                <button className="w-full border border-white rounded-lg px-4 py-2 flex items-center justify-center gap-2 hover:bg-red-500 transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2 0h20v24H2z" fill="none" />
                    <path d="M19 12c0-1.1-.9-2-2-2v-1.5c0-.83-.67-1.5-1.5-1.5S14 7.17 14 8v1c-1.1 0-2 .9-2 2s.9 2 2 2v1c0 .83.67 1.5 1.5 1.5S17 16.83 17 16v-1.5c1.1 0 2-.9 2-2zm-9-8C7.13 4 5.6 5.13 5.6 6.6v10.8C5.6 18.87 7.13 20 9 20h2V4H9zm4 0v16h2c1.87 0 3.4-1.13 3.4-2.6V6.6C19.4 5.13 17.87 4 16 4h-2z" />
                  </svg>
                  <span className="text-sm font-semibold">PlayMarket</span>
                </button>

                <button className="w-full border border-white rounded-lg px-4 py-2 flex items-center justify-center gap-2 hover:bg-red-500 transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.05 13.5c-.91 0-1.82.55-2.25 1.51.5.72.81 1.58.81 2.49 0 2.49-1.84 4.5-4.1 4.5-1.23 0-2.32-.56-3.06-1.43-.37.57-.58 1.23-.58 1.93 0 2.97 2.16 5.5 5.25 5.5 2.67 0 5-1.87 5.55-4.49.24-1.14.23-2.84-.76-8.01zM3 13.5h8v2H3z" />
                  </svg>
                  <span className="text-sm font-semibold">AppStore</span>
                </button>
              </div>

              <div className="flex gap-3 flex-wrap">
                <a
                  href="#"
                  className="bg-white text-red-600 rounded-full p-2 hover:bg-red-100 transition"
                  aria-label="Chat"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="bg-white text-red-600 rounded-full p-2 hover:bg-red-100 transition"
                  aria-label="X"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.165-6.75-5.91 6.75h-3.308l7.73-8.835L2.552 2.25h6.756l4.967 6.547z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="bg-white text-red-600 rounded-full p-2 hover:bg-red-100 transition"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="bg-white text-red-600 rounded-full p-2 hover:bg-red-100 transition"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069-3.204 0-3.584-.012-4.849-.069-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                    <path d="M5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="bg-white text-red-600 rounded-full p-2 hover:bg-red-100 transition"
                  aria-label="YouTube"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="bg-white text-red-600 rounded-full p-2 hover:bg-red-100 transition"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.586s.046-8.827 0-9.745h3.586v1.381c.43-.664 1.201-1.61 2.929-1.61 2.142 0 3.744 1.395 3.744 4.393v5.581zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.71 0-.955.77-1.71 1.958-1.71 1.187 0 1.915.755 1.937 1.71 0 .952-.75 1.71-1.98 1.71zm1.946 11.597H3.392V9.707h3.891v10.745zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Disclaimer Text */}
          <div className="border-t border-red-500 pt-6">
            <p className="text-xs text-center text-red-100 mb-4">
              Sayfa tagdim etilgan ma'lumotlar bemorga tasheis qo'yish va davolash uchun ishlatilinshi mumkin emas va
              shifokoraning o'mni bosa olmaydi.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-red-700 py-4">
        <p className="text-center text-xs text-red-100">© 2025 MCHJ «Tenzosoft». Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  )
}
