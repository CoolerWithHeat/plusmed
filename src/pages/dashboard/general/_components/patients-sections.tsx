import { useNavigate } from "react-router-dom";
import {
    ExpertCardSkeleton,
} from "@/components/common/experts-card";
import CarouselComponent from "@/components/common/carousel";
import { CarouselContent, CarouselItem } from "@/components";
import type { IPatient } from "@/types/_authentificated/patient";
import { AppointmentCard } from "../../make-appointment/_components/appointment-card";
import { useAuthStore } from "@/stores/auth-store";

interface DoctorCarouselProps {
    data: IPatient[];
    isLoading: boolean;
    onClick?: (id: number) => void
}

export default function PatientsSection({
    data,
    isLoading,
    // onClick
}: DoctorCarouselProps) {
    const { auth: { user } } = useAuthStore()
    const navigate = useNavigate();

    if (isLoading) {
        return (
            <div className="relative">
                <div className="flex gap-4 overflow-hidden">
                    {[...Array(3)].map((_, idx) => (
                        <ExpertCardSkeleton key={idx} className="min-w-[280px] max-w-[280px]" />
                    ))}
                </div>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return null;
    }

    return (
        <div className="relative">
            <CarouselComponent total={data.length}>
                <CarouselContent className="-ml-2">
                    {
                        data.map((patient) => (
                            <CarouselItem
                                key={patient.patientId}
                                className="select-none basis-full md:basis-1/2 lg:basis-1/3 pl-2 my-2"
                            >
                                <AppointmentCard
                                    appointment={{ ...patient, doctorName: user?.fullName }}
                                    onClick={() => navigate(`/dashboard/my-patients/${patient.patientId}`)}
                                />
                            </CarouselItem>
                        ))
                    }
                </CarouselContent>
            </CarouselComponent>
        </div>
    );
}
