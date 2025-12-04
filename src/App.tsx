import { useTranslation } from "react-i18next"

export default function App() {
  const {t} = useTranslation();
  return (
    <div className="w-[100wv] h-screen flex items-center justify-center gap-3">
     <div className="bg-primary">
      hi
     </div>
    </div>
  )
}