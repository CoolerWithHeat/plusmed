import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LANGUAGES } from "@/constants/locale";
import { defaultDoctorProfile } from "@/mock-data";
import {
	CalendarDays,
	Mars,
	MessageCircleMore,
	Phone,
	Share2,
	Venus
} from "lucide-react";

interface Language {
	label: string;
	value: string;
	countryCode: string;
}

interface TimeSlot {
	time: string;
	isBooked: boolean;
}

interface DoctorProfileProps {
	name: string;
	imageUrl?: string;
	gender: "male" | "female";
	specializations: string[];
	experience: string;
	languages: Language[];
	consultationPrice: {
		duration: string;
		amount: number;
		currency: string;
	};
	timeSlots: TimeSlot[];
	lastUpdated: string;
	onShare?: () => void;
	onMessage?: () => void;
	onCall?: () => void;
	onBookAppointment?: () => void;
}

export default function UserProfile({
	name = defaultDoctorProfile.name,
	imageUrl,
	gender = defaultDoctorProfile.gender,
	specializations = defaultDoctorProfile.specializations,
	experience = defaultDoctorProfile.experience,
	languages = [],
	consultationPrice = defaultDoctorProfile.consultationPrice,
	timeSlots = [],
	lastUpdated = defaultDoctorProfile.lastUpdated,
	onShare,
	onMessage,
	onCall,
	onBookAppointment,
}: DoctorProfileProps) {
  return (
    <div className="container min-h-screen pb-16">
      {/* Main Content */}
      <div className="mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8">
          {/* Left Sidebar - Doctor Info */}
          <div>
            <div className="bg-white rounded-2xl">
              <h1 className="text-[24px] font-bold font-montserrat leading-[29px] mb-6">
                {name}
              </h1>
              {/* Doctor Image */}
              <div className="mb-[10px]">
                <img
                  width={160}
                  height={160}
                  src={imageUrl || "/placeholder-doctor.png"}
                  alt={name}
                  className="rounded-xl object-cover"
                />
              </div>
              {/* Gender Badge */}
              <div className="flex mb-8 gap-2">
                <Badge className="flex items-center gap-2 w-[160px] bg-vibe-pure-pink text-primary hover:bg-vibe-pure-pink px-6 py-2 rounded-lg border-0">
                  {gender === "male" ? <Mars size={24} /> : <Venus size={24} />}
                  <p className="font-semibold font-montserrat text-base">
                    {gender === "male" ? "Erkak" : "Ayol"}
                  </p>
                </Badge>
              </div>
              {/* Doctor Details */}
              <div className="space-y-6">
                <div>
                  <p className="text-[#000D2480] text-[12px] font-montserrat leading-[12px] mb-1">
                    Yo'nalishi:
                  </p>
                  <p className="text-[#000D24] font-montserrat text-[16px] font-medium leading-[15px]">
                    {specializations.join(", ")}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-[14px] font-montserrat leading-[17px] mb-1">
                    Tajriba:
                  </p>
                  <p className="font-montserrat text-[16px] font-medium leading-[15px]">
                    {experience}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-[14px] font-montserrat leading-[17px] mb-2">
                    Qabul tili
                  </p>
                  <div className="flex gap-2">
                    {LANGUAGES.map((lang) => {
                      return (
                        <img
                          key={lang.value}
                          src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
                          alt={lang.label}
                          className="w-8 h-8 rounded-full object-cover p-1 bg-[#EDEDED]"
                        />
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-gray-500 text-sm font-montserrat leading-[17px] mb-1">
                    Konsultatsiya narxi
                  </p>
                  <p className="text-primary text-[20px] font-bold font-montserrat leading-[20px]">
                    {consultationPrice.duration}/ {consultationPrice.amount} {consultationPrice.currency}
                  </p>
                </div>
              </div>
              {/* Action Buttons */}
              <div className="grid grid-cols-4 gap-2 mt-10">
                <Button
                  size="icon"
                  className="bg-primary hover:bg-primary/90 rounded-xl h-12 w-14"
                  onClick={onShare}
                >
                  <Share2 className="w-7 h-7" />
                </Button>
                <Button
                  size="icon"
                  className="bg-primary hover:bg-primary/90 rounded-xl h-12 w-14"
                  onClick={onMessage}
                >
                  <MessageCircleMore className="w-7 h-7" />
                </Button>
                <Button
                  size="icon"
                  className="bg-primary hover:bg-primary/90 rounded-xl h-12 w-14"
                  onClick={onCall}
                >
                  <Phone className="w-7 h-7" />
                </Button>
                <Button
                  size="icon"
                  className="bg-vibe-pure-pink hover:bg-vibe-pure-pink text-primary rounded-xl h-12 w-full"
                  onClick={onBookAppointment}
                >
                  <CalendarDays className="w-7 h-7" />
                </Button>
              </div>
            </div>
          </div>

          {/* Right Content - Calendar and Time Slots */}
          <div>
            <div className="bg-white rounded-2xl">
              <h2 className="text-[20px] font-bold font-montserrat leading-[24px] mb-8">
                Qabul vaqtlari
              </h2>

              <div className="flex gap-8">
                {/* Calendar Space - Empty but maintains layout */}
                <div className="w-[220px] flex-shrink-0" />

                {/* Time Slots */}
                <div className="flex-1">
                  <div className="flex items-center justify-end mb-4">
                    <span className="text-[14px] font-semibold text-[#000D2480] font-montserrat leading-[14px]">
                      Yangilangan: {lastUpdated}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {timeSlots.map((slot) => {
                      return (
                        <Button
                          key={slot.time}
                          variant="outline"
                          className={`text-[16px] font-montserrat leading-[17px] h-11 rounded-full ${
                            slot.isBooked
                              ? "bg-pink-200 text-pink-600 border-pink-200 hover:bg-pink-200 cursor-not-allowed"
                              : "border-gray-300 hover:bg-gray-50"
                          }`}
                          disabled={slot.isBooked}
                        >
                          {slot.time}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
