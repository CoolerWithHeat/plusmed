import { type GenderValue, mapGender } from "@/components/common/gender-mapper";
import { Badge } from "@/components/ui/badge";
import { LANGUAGES } from "@/constants/locale";
import { formatDateLocal } from "@/utils/date-format";
import { Mars, Venus } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDialogStore } from "../_store/dialog-store";
import { useDoctorStore } from "../_store/doctor-store";
import AppointmentDialog from "./appointment-dialog";
import { TimeSlotSelection } from "./time-slot-selection";
import { useTimeSlotAvailability } from "./use-time-slot-availability";
import UserProfileActions from "./user-profile-actions";

export default function UserProfile({
  doctorId,
  className,
}: {
  doctorId: string;
  className?: string;
}) {
  const { t } = useTranslation();
  const { selectedDoctor } = useDoctorStore();
  const { appointmentDialogDate } = useDialogStore();

  const {
    selectedDate,
    selectedTimeSlot,
    setSelectedTimeSlot,
    timeSlots,
    onSelectDate,
  } = useTimeSlotAvailability({ doctorId });

  // Sync background calendar with dialog date changes
  useEffect(() => {
    if (
      appointmentDialogDate &&
      (!selectedDate ||
        appointmentDialogDate.toDateString() !== selectedDate.toDateString())
    ) {
      onSelectDate(appointmentDialogDate);
    }
  }, [appointmentDialogDate]);

  if (!selectedDoctor) {
    return null;
  }

  const name = selectedDoctor.fullName;
  const imageUrl = selectedDoctor.profileImageUrl;
  const gender = mapGender(selectedDoctor.gender as GenderValue);
  const specializations = selectedDoctor.speciality;
  const experience = `${selectedDoctor.experience} ${t("common.year")}`;
  const consultationPrice = {
    duration: `1 ${t("landing-parts.doctor-profile.minute")}`,
    amount: selectedDoctor.fee.toLocaleString(),
    currency: "UZS",
  };

  const doctorLanguages = LANGUAGES.filter((lang) =>
    selectedDoctor.consultationLanguages?.some((docLang) =>
      lang.value.toLowerCase().startsWith(docLang.toLowerCase())
    )
  );

  return (
    <>
      <AppointmentDialog
        localSetSelectedTimeSlot={setSelectedTimeSlot}
        backgroundOnSelectDate={onSelectDate}
      >
        <div />
      </AppointmentDialog>
      <div className="flex flex-col xl:grid xl:grid-cols-[300px_1fr] gap-6">
        <div className="w-full flex flex-col items-start">
          <div
            className={`bg-background rounded-2xl w-full max-w-300 space-y-4 ${className}`}
          >
            <h1 className="text-lg sm:text-lg md:text-xl font-bold font-montserrat leading-tight mb-6 text-left">
              {name}
            </h1>
            <div className="mb-2 flex justify-start">
              <img
                width={160}
                height={160}
                src={imageUrl || "/placeholder-doctor.png"}
                alt={name}
                className="rounded-xl object-cover"
              />
            </div>
            <div className="flex mb-8 gap-2 justify-start">
              <Badge className="flex items-center gap-2 w-40 bg-vibe-pure-pink text-primary hover:bg-vibe-pure-pink px-6 py-2 rounded-lg border-0 [&>svg]:size-6">
                {gender === "male" ? <Mars size={20} /> : <Venus size={20} />}
                <p className="font-semibold font-montserrat text-base">
                  {gender === "male"
                    ? t("landing-parts.doctor-profile.male")
                    : t("landing-parts.doctor-profile.female")}
                </p>
              </Badge>
            </div>
            <div className="space-y-6 text-left">
              <div>
                <p className="text-gray-500 text-sm font-montserrat leading-4 mb-1">
                  {t("landing-parts.doctor-profile.specialization")}
                </p>
                <p className="text-foreground font-montserrat text-base font-medium ">
                  {specializations.join(", ")}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm font-montserrat leading-4 mb-1">
                  {t("landing-parts.doctor-profile.experience")}
                </p>
                <p className="font-montserrat text-base font-medium leading-[15px]">
                  {experience}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm font-montserrat leading-4 mb-2">
                  {t("landing-parts.doctor-profile.consultation-language")}
                </p>
                <div className="flex gap-2 justify-start">
                  {doctorLanguages.length > 0 ? (
                    doctorLanguages.map((lang) => (
                      <img
                        key={lang.value}
                        src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
                        alt={lang.label}
                        className="w-8 h-8 rounded-full object-cover p-1 bg-specialist-gray-background"
                      />
                    ))
                  ) : (
                    <span className="text-sm text-gray-400">
                      {t("landing-parts.doctor-profile.no-languages")}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <p className="text-gray-500 text-sm font-montserrat leading-[17px] mb-1">
                  {t("landing-parts.doctor-profile.consultation-price")}
                </p>
                <p className="text-primary text-lg font-bold font-montserrat leading-5">
                  {consultationPrice.duration}/ {consultationPrice.amount}
                  {consultationPrice.currency}
                </p>
              </div>
            </div>

            <UserProfileActions />
          </div>
        </div>

        <div>
          <div className="flex flex-col mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <h2 className="text-base sm:text-lg md:text-lg font-bold font-montserrat leading-tight text-left">
                {t("landing-parts.doctor-profile.appointment-times")}
              </h2>
              {selectedDoctor?.lastUpdatedDate && (
                <span className="text-sm font-semibold text-specialist-text-muted font-montserrat mt-2 md:mt-0">
                  {t("landing-parts.doctor-profile.updated")}{" "}
                  {formatDateLocal(selectedDoctor?.lastUpdatedDate)}
                </span>
              )}
            </div>
          </div>
          <TimeSlotSelection
            selectedDate={selectedDate}
            onSelectDate={onSelectDate}
            timeSlots={timeSlots}
            selectedTimeSlot={selectedTimeSlot}
            setSelectedTimeSlot={setSelectedTimeSlot}
          />
        </div>
      </div>
    </>
  );
}
