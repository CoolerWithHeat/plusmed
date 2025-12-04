import { useState } from "react";
import Button from "./components/ui/button";

export default function App() {
  const [count, setCount] = useState(0)
  const handleClick = (type: "plus" | "minus") => {
    if (type === "plus") {
      setCount(count + 1)
    } else if (type === "minus") {
      setCount(count - 1)
    } else {
      setCount(0)
    }
  }
  return (
    <div className="w-[100wv] h-screen flex flex-col gap-10 items-center justify-center">
      <Button size={"default"} variant={"default"} className="border px-5 py-5 text-xl text-white border-gray-300 bg-red-600" onClick={() => handleClick("minus")}>
        -
      </Button>
      <p className="text-5xl">Count: {count}</p>
      <Button size={"default"} variant={"default"} className="border px-5 py-5 text-xl text-white border-gray-300 bg-green-600" onClick={() => handleClick("plus")}>
        +
      </Button>
    </div>
  )
}