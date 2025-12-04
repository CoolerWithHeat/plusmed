import { useTranslation } from "react-i18next"
import { Button } from "./components/ui";

export default function App() {
  const {t} = useTranslation();
  return (
    <div className="w-[100wv] h-screen flex items-center justify-center gap-3">
    <Button>
    Btn
    </Button>
    </div>
  )
}