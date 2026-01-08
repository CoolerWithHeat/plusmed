import PageWrapper from "@/components/common/page-wrapper";
import { ExpandableChatUsage } from "@/components/expendable-chat/expendable-chat-usage";
import FaqSection from "./_components/faq-section";
import Hero from "./_components/hero";
import OnlineAdvice from "./_components/online-advice";
import SymptomsSection from "./_components/symptoms";

export default function MainLanding() {
  return (
    <PageWrapper className="flex flex-col space-y-10 overflow-hidden">
      <Hero />
      <SymptomsSection />
      <OnlineAdvice />
      <ExpandableChatUsage />
      <FaqSection />
    </PageWrapper>
  );
}
