/** @format */

import { useTranslation } from "react-i18next";
import { H3 } from "@/components/typography";
import { Button } from "@/components/ui";

const OnlineConsultation = () => {
  const { t } = useTranslation();
  return (
    <div className='w-full flex flex-col items-center relative'>
      <H3 className='font-montserrat uppercase leading-10 text-center'>
        ONLAYN MASLAHAT XIZMATIDAN FOYDALANISH USULLARI
      </H3>

      <div className='absolute top-24 -z-10 w-full rounded-half h-200 sm:h-[250px] md:h-[300px] lg:h-500 xl:h-[620px] bg-gradient-to-b from-[#fff9fa] to-background mt-7 lg:mt-0' />

      <div className='w-full flex flex-col-reverse lg:flex-row lg:items-center container relative lg:h-[1000px] h-[750px]'>
        <div className='w-full h-full lg:w-2/5 flex items-center justify-center mt-6 lg:mt-0'>
          <div className='w-4/5 md:w-3/5 flex flex-col gap-4'>
            <h1 className='font-montserrat font-bold text-xl md:text-2xl'>
              Voice & Video Calls
            </h1>
            <p className='leading-7 text-sm md:text-base'>
              Connect with your doctor through high-quality audio or video when
              you need a consultation — without visiting the clinic.
            </p>

            <Button className=' border border-primary rounded-full bg-primary uppercase h-20 md:h-16 font-montserrat px-8 md:px-10 font-medium'>
              {t("landing-parts.hero.cta")}
            </Button>
          </div>
        </div>

        {/* IMAGE BLOCK */}
        <div className=' w-full lg:w-3/5 h-3/5 lg:h-full relative flex justify-center'>
          {/* PHONE */}
          <img
            src='/icons/iphone16pro.svg'
            alt=''
            className='absolute w-[400px] lg:w-full -top-0 lg:-top-6 left-0 [mask-image:linear-gradient(to_bottom,black_50%,transparent)]'
          />
          <img
            src='/icons/background_image.svg'
            alt=''
            className=' absolute w-[330px] lg:w-full -top-6 lg:-top-20 left-16 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]'
          />
        </div>
      </div>
    </div>
  );
};

export default OnlineConsultation;
