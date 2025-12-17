import { FullScreenLoader } from "@/components/loader";
import { SymptomsService } from "@/services/symptoms";
import CommonToggle from "./toggle-symptom-item";

const apiSerive = new SymptomsService()

const SymptomBlocks = () => {
  const { data: symptoms, isLoading, error } = apiSerive.useFetchSymptomsList();

  if (isLoading) return <FullScreenLoader/>;
  if (error) return <p>Ошибка при загрузке симптомов</p>;

  return (
    <div>
      {symptoms?.length > 0 ? (
        <CommonToggle list={symptoms}/>
      ) : (
        <p>Нет симптомов для этой буквы</p>
      )}
    </div>
  );
};

export default SymptomBlocks;
