
import UserProfile from './_components/user-profile'
import doctorImage from "@/assets/specialist-image.svg";
import { LANGUAGES } from "@/constants/locale";
import { bookedSlots, timeSlots } from "@/mock-data";

const index = () => {
  // Mock data - replace with actual API data
  const mockTimeSlots = timeSlots.map((time) => ({
    time,
    isBooked: bookedSlots.includes(time),
  }));

  return (
    <div>
       <UserProfile 
         name="Dr. Azamat Kadir"
         imageUrl={doctorImage}
         gender="male"
         specializations={["Urolog", "O'pka kasalliklari"]}
         experience="4 yil"
         languages={LANGUAGES}
         consultationPrice={{
           duration: "5 daq",
           amount: 4500,
           currency: "UZS"
         }}
         timeSlots={mockTimeSlots}
         lastUpdated="12.03.2025"
       />
    </div>
  )
}

export default index
