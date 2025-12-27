import PageWrapper from "@/components/common/page-wrapper";
import { H3 } from "@/components/typography";
import { EllipsisVertical } from "lucide-react";
import UserDialogram from "@/pages/dashboard/general/_components/user-diogram";

const PatientInfo = () => {
  return (
    <PageWrapper className="bg-background px-4 rounded-lg h-screen space-y-4">

      <div className=" flex justify-between items-center py-2">
        <H3>Patient Info</H3>
        <EllipsisVertical />
      </div>

      <div className="flex border p-3 rounded-lg items-center justify-between">

        <div className=" flex gap-3">
          <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="" className=" rounded-lg" />

          <div className="space-y-2 flex flex-col justify-center ">
            <h2 className="text-2xl font-semibold">Oleg Petrov</h2>
            <span>09.22.2000</span>
            <div className="bg-pink-200 rounded-full w-24 py-1 flex items-center justify-center">
              <p className=" text-primary ">sapInfo</p>
            </div>
          </div>

        </div>

      <div className="flex justify-center px-3">
          <UserDialogram 
          userInfo={{
            height: 1.87,
            weight: 98,
            heartRate: 101,
            bloodPressure: 2,
          }}
        />
      </div>

      </div>


      <div>
        <h2 className="text-lg font-semibold">Documents</h2>
      </div>
    </PageWrapper>
  );
};

export default PatientInfo;
