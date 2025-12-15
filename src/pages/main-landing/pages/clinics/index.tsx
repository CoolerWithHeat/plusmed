import { Input } from "@/components/ui/input";
import { ClinicsAPI } from "@/services/clinics";
import { AxiosError } from "axios";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import ClinicsInfo from "./_components/clinics-info";
import { useClinicsStore } from "./_store/clinics-store";

const { useFetchClinicsBySearch } = new ClinicsAPI();

export default function Clinics() {
  const [searchQuery, setSearchQuery] = useState("");
  const {  setClinics } = useClinicsStore();

  const { mutateAsync, data, error, isSuccess, isPending } =
    useFetchClinicsBySearch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        await mutateAsync({ search: searchQuery });
      } catch (err) {
        console.error("Error fetching clinics:", err);
      }
    };

    const timer = setTimeout(() => {
      fetchData();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, mutateAsync]);

  useEffect(() => {
    if (isSuccess && data?.object) {
      setClinics(data.object);
    }
  }, [isSuccess, data, setClinics]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  if (error instanceof AxiosError) {
	throw new Error(error?.response?.data?.message || 'An error occupted!')
  }

  return (
    <div className="container mx-auto py-8 space-y-8">
      <p>Bosh sahifa - Klinikalar</p>
      <h2 className="text-xl font-montserrat font-semibold">
        Barcha klinikalar
      </h2>

      <div className="relative w-[324px]">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Klinika qidirish"
          value={searchQuery}
          onChange={handleSearchChange}
          className="pl-10 h-11 rounded-xl bg-muted border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>

      <ClinicsInfo isLoading={isPending} />
    </div>
  );
}
