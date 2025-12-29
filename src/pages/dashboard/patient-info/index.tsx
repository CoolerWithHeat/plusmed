import { useTranslation } from "react-i18next";
import { Button } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import UserDialogram from "@/pages/dashboard/general/_components/user-diogram";
import { MessageCircleIcon, Phone } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const PatientInfo = () => {
  const { t } = useTranslation();
  const { patientId } = useParams();
  const navigate = useNavigate();

  return (
    <PageWrapper className="bg-background p-4 rounded-lg h-screen space-y-4">
      <div className="border rounded-lg flex items-start justify-between p-4 ">
        <div className="flex flex-col space-y-5">
          <div className=" flex gap-3">
            <img
              src="https://randomuser.me/api/portraits/men/1.jpg"
              alt=""
              className=" rounded-lg"
            />

            <div className="space-y-2 flex flex-col justify-center ">
              <h2 className="text-2xl font-semibold">Oleg Petrov</h2>
              <span>09.22.2000</span>
              <div className="bg-pink-200 rounded-full w-24 py-1 flex items-center justify-center">
                <p className=" text-primary ">sapInfo</p>
              </div>
            </div>
          </div>
          <div className="flex">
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
        <div className="flex items-center gap-2">
          <Button
            className="rounded-lg p-0 px-4 py-7"
            onClick={() =>
              navigate(`/dashboard/messages?patientId=${patientId}`)
            }
          >
            <MessageCircleIcon />
          </Button>
          <Button className="rounded-lg p-0 px-4 py-7">
            <Phone />
          </Button>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold">
          {t("navigationLinks.documents")}
        </h2>
      </div>
    </PageWrapper>
  );
};

export default PatientInfo;
