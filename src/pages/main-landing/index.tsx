/** @format */

import Hero from "./_components/hero";
import OnlineAdvice from "./_components/online-advice";
// import OnlineConsultation from "./_components/online-consultation";
import SymptomsSection from "./_components/symptoms";

export default function MainLanding() {
  return (
    <div className='flex flex-col gap-5'>
      <Hero />
      <SymptomsSection />
      <OnlineAdvice />
      {/* <OnlineConsultation /> */}
    </div>
  );
}
