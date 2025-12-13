import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import ClinicsInfo from "./clinics-info";

export default function Clinics() {
  return (
    <div className="container mx-auto h-screen py-8 space-y-8">
      <p>Bosh sahifa - Klinikalar</p>
      <h2 className="text-xl font-montserrat font-semibold">
        Barcha klinikalar
      </h2>

      <div className="relative w-[324px]">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder="Klinika qidirish"
          className="pl-10 h-11 rounded-xl bg-muted border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>

      <ClinicsInfo />
    </div>
  );
}
