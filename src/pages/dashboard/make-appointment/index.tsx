import { Input } from "@/components";
import { MessageCircleMore, Search } from "lucide-react";
import AppointmentRefiner from "./_components/appointment-refiner";
import { useTranslation } from "react-i18next";

export default function MakeAppointmentPage() {
   const { t } = useTranslation();
  return (
    <div className="bg-background border border-gray-200 p-4 rounded-xl space-y-5">
      <div className="flex justify-between gap-2">
        <form className="relative w-[324px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t("dashboard.make-appointment.search")}
            className="pl-10 h-11 rounded-xl bg-muted border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </form>

       <div className="hidden lg:block">
         <AppointmentRefiner  /> 
       </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3">
        <div className="border border-gray-200 rounded-xl p-3 space-y-3 ">
          <div className="flex justify-between items-center gap-3">
            <img
              className="w-20 h-20 md:w-20 md:h-20 xl:w-24 xl:h-24 rounded-lg"
              src="https://fastly.picsum.photos/id/58/1280/853.jpg?hmac=YO3QnOm9TpyM5DqsJjoM4CHg8oIq4cMWLpd9ALoP908"
              alt="Фото"
            />
            <div className="space-y-2">
              <h2 className="text-lg md:text-sm lg:text-base xl:text-base 2xl:text-xl font-semibold">Dr. Prem Sharma</h2>
              <p className="text-sm text-gray-400">Today | 16:00 PM</p>
              <p className="text-sm font-semibold text-primary">Upcoming</p>
            </div>
            <div className="w-12 h-12 md:w-16 md:h-16 xl:w-12 xl:h-12 bg-pink-100 rounded-full flex items-center justify-center">
              <MessageCircleMore className="text-primary " />
            </div>
          </div>
          {/* <div className="border-t border-gray-200"></div>
		  <div className="flex justify-between">
			<button type="button" className="flex justify-center items-center border border-primary text-primary rounded-lg p-2">Cancel Appointment</button>
			<button type="button" className="flex justify-center items-center bg-primary text-white rounded-lg p-2">Reschedule</button>
		  </div> */}
        </div>
      </div>
    </div>
  );
}
