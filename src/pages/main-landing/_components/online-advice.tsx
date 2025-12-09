import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import twentyforSupport from "@/assets/24to7Support.svg";
import inAppMesssageImg from "@/assets/inAppMessage.svg";
import { H3 } from "@/components/typography";
import { Button } from "@/components/ui";

const slides = [
  {
    title: "Easy In-App Messaging",
    description:
      "Send questions, share updates, or receive instructions directly from your doctor in a secure chat environment.",
    phone: inAppMesssageImg,
  },
  {
    title: "24/7 Doctor Access",
    description:
      "Connect with professional doctors anytime from your home using our secure telemedicine platform.",
    phone: twentyforSupport,
  },
];

const OnlineAdvice = () => {
  const [active, setActive] = useState(0);

  const prev = () => {
    setActive((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const next = () => {
    setActive((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const { title, description, phone } = slides[active];

  return (
    <div className="overflow-hidden flex flex-col relative gap-5 justify-center items-center mb-20">
      <H3 className="font-montserrat uppercase leading-10">
        Onlayn maslahat xizmatidan foydalanish usullari
      </H3>
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-5">
          <div className="flex flex-col justify-center items-center lg:items-start w-full max-w-md text-center lg:text-left min-h-[420px] lg:min-h-[500px]">
            <h1 className="text-lg sm:text-xl font-bold mb-3 md:mb-4">{title}</h1>
            <p className="mb-6 md:mb-8 text-sm sm:text-base text-gray-600 leading-relaxed">
              {description}
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-3 mb-6 md:mb-8">
              <Button
                onClick={prev}
                variant="customizable"
                className="rounded-full w-10 h-10 p-0 text-primary bg-[hsl(348,81%,94%)]"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <Button
                onClick={next}
                variant="customizable"
                className="rounded-full w-10 h-10 p-0 text-primary bg-[hsl(348,81%,94%)]"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            <Link
              to="#"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto lg:mx-0 bg-primary text-white font-medium px-6 sm:px-8 py-3 rounded-full inline-block w-max uppercase text-xs sm:text-sm tracking-wide transition-colors text-center"
            >
              Shifokor qabuliga yozilish
            </Link>
          </div>
          <div className="relative w-full flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-[400px] sm:max-w-[460px] md:max-w-[520px] lg:max-w-[580px] xl:max-w-[640px]
                  h-[480px] sm:h-[540px] md:h-[600px] lg:h-[660px]	
                  overflow-hidden z-10 flex items-center justify-center"
            >
              <img
                key={phone}
                className="w-full h-full object-contain transition-all duration-500"
                src={phone}
                alt="phone"
                draggable={false}
              />

              <div className="absolute inset-x-0 bottom-0 h-48 sm:h-56 bg-gradient-to-t from-white via-white/90 to-transparent z-20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnlineAdvice;