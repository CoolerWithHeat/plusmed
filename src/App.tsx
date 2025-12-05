// import { useTranslation } from "react-i18next";
// import Button from "./components/ui/button";

import FormPart from "@/pages/components/form-part";
import UiPart from "@/pages/components/ui-part";

export default function App() {
  // const { t } = useTranslation();
  return (
    <div className="w-[100wv] min-h-screen flex flex-col items-center justify-center gap-3">
      {/* <Button>Btn</Button> */}
      <UiPart /> 
      <FormPart />
    </div>
  );
}
