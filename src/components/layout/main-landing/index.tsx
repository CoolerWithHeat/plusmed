import { useRef } from "react";
import LoadingBar, { type LoadingBarRef } from "react-top-loading-bar";
import GetDoctorCalls from "@/components/common/call-specialities/get-calls";
import ScrollToTop from "../scroll-to-top";
import Footer from "./footer";
import { Navbar } from "./navbar";
import { useAuthStore } from "@/stores/auth-store";

interface MainLandingLayoutProps {
  children: React.ReactNode;
}

export default function MainLandingLayout({
  children,
}: MainLandingLayoutProps) {
  const ref = useRef<LoadingBarRef>(null);
  const {
    auth: { user },
  } = useAuthStore();

  return (
    <>
      <LoadingBar color="#f11946" ref={ref} shadow={false} />
      <div className="overflow-hidden">
        <Navbar />
        {children}
        {user?.role === "patient" && <GetDoctorCalls />}
        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
}
