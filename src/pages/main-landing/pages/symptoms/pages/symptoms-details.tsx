import { SymptomsService } from "@/services/symptoms";
import AlphabetList from "../_components/alphabet-list";
import SymptomsBlock from "../_components/symptom-blocks";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { initialPaginationParams } from "@/constants/pagination";
import PageWrapper from "@/components/common/page-wrapper";

const { useFetchSymptomInfo, useFetchSymptomDetails } = new SymptomsService();

export default function SymptomsDetels() {
  const [selectedSymbol, setSelectedSymbol] = useState<string>("");
  const [showAll] = useState(false);
  const params = useParams<{ id: string }>() as { id: string };

  const { data: symptomData } = useFetchSymptomInfo({ symptom: params?.id });

  const { mutateAsync, data } = useFetchSymptomDetails();

  useEffect(() => {
    mutateAsync({
      name: "",
      page: initialPaginationParams.page,
      pageSize: initialPaginationParams.pageSize,
      slugList: ['cosmetologist'],
    });
  }, [mutateAsync, params]);

  console.log(data, 'symptom doctors', );
console.log(symptomData, 'data')

  return (
    <PageWrapper className="container py-8 space-y-4">
      <AlphabetList
        selectedSymbol={selectedSymbol}
        setSelectedSymbol={setSelectedSymbol}
      />
      {selectedSymbol && (
        <SymptomsBlock selectedSymbol={selectedSymbol} showAll={showAll} />
      )}
    </PageWrapper>
  );
}
