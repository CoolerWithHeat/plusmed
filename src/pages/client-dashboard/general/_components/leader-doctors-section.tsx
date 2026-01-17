import { CarouselContent, CarouselItem } from "@/components";
import CallSpecialties from "@/components/common/call-specialities";
import CarouselComponent from "@/components/common/carousel";
import {
  ExpertCard,
  ExpertCardSkeleton,
} from "@/components/common/experts-card";
import type { Doctor } from "@/types/doctor";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface DoctorCarouselProps {
  doctors: Doctor[];
  isLoading: boolean;
  onClick?: (id: number) => void;
}

export default function LeaderDoctorsSection({
  doctors,
  isLoading,
  onClick,
}: DoctorCarouselProps) {
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isCallSpecialtiesOpen, setIsCallSpecialtiesOpen] =
    useState<boolean>(false);

  const handleCall = (id: number) => {
    const doctor = doctors.find((d) => d.id === id);
    if (doctor) {
      setSelectedDoctor(doctor);
      setIsCallSpecialtiesOpen(true);
    }
  };

  if (isLoading) {
    return (
      <div className="relative">
        <div className="flex gap-4 overflow-hidden">
          {[...Array(3)].map((_, idx) => (
            <ExpertCardSkeleton
              key={idx}
              className="min-w-[280px] max-w-[280px]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!doctors || doctors.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      <CarouselComponent total={doctors.length}>
        <CarouselContent className="-ml-2">
          {doctors.map((doctor) => (
            <CarouselItem
              key={doctor.id}
              className="select-none basis-full md:basis-1/2 lg:basis-1/3 pl-2 my-2"
            >
              <ExpertCard
                expertInfo={doctor}
                onClick={() => {
                  if (onClick) {
                    onClick(doctor.id);
                  } else {
                    navigate(`/specialists/${doctor.id}`);
                  }
                }}
                actions={{
                  onChat: (id) => {
                    navigate(`/dashboard/messages?doctorId=${id}`);
                  },
                  onCall: (id) => {
                    handleCall(id);
                  },
                }}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselComponent>
      <CallSpecialties
        dialogValues={{
          open: isCallSpecialtiesOpen,
          setOpen: setIsCallSpecialtiesOpen,
        }}
        specialties={selectedDoctor as Doctor}
      />
    </div>
  );
}
