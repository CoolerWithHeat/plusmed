import * as React from "react"
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"

// Simplified Select Component
function Select({ value, onValueChange, children }: { value: string; onValueChange: (value: number) => void; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  // === 🔥 NEW: tashqariga bosilganda yopiladi ===
  React.useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [])
  // =================================================

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between gap-2 px-3 py-2 border border-gray-300 rounded-md bg-background text-sm hover:bg-gray-50"
      >
        <span>{value}</span>
        <ChevronDown className="size-4" />
      </button>

      {open && (
        <div
          className="absolute top-full left-0 right-0 mt-2 bg-background border border-gray-300 rounded-md shadow-lg z-50 
               max-h-60 overflow-y-auto"
        >
          {React.Children.map(children, (child) =>
            React.isValidElement<{ onClick?: (value: number) => void }>(child)
              ? React.cloneElement(child, {
                onClick: (v: number) => {
                  onValueChange(v)
                  setOpen(false)
                },
              } as React.Attributes)
              : null
          )}
        </div>
      )}
    </div>
  )
}


function SelectItem({ value, onClick, children }: { value: number; onClick: (value: number) => void; children: React.ReactNode }) {
  return (
    <button
      onClick={() => onClick(value)}
      className="w-full text-left px-3 py-2 hover:bg-blue-50 text-sm"
    >
      {children}
    </button>
  )
}

// Calendar Component with Select
function Calendar({ className = "" }) {
  const [month, setMonth] = React.useState(new Date().getMonth())
  const [year, setYear] = React.useState(new Date().getFullYear())
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null)

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDay = new Date(year, month, 1).getDay()
  const monthName = new Date(year, month, 1).toLocaleString("default", {
    month: "long",
  })

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i)

  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11)
      setYear(year - 1)
    } else {
      setMonth(month - 1)
    }
  }

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0)
      setYear(year + 1)
    } else {
      setMonth(month + 1)
    }
  }

  const handleDayClick = (day: number) => {
    setSelectedDate(new Date(year, month, day))
  }

  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    label: new Date(year, i, 1).toLocaleString("default", { month: "short" }),
    value: i,
  }))

  const yearOptions = Array.from({ length: 10 }, (_, i) => year - 5 + i)

  return (
    <div className={`bg-background p-6 rounded-lg border border-gray-300 shadow-sm ${className}`}>
      <div className="flex items-center justify-between mb-4 gap-2">
        <button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-gray-100 rounded-md"
        >
          <ChevronLeft className="size-4" />
        </button>

        <div className="flex gap-2 justify-center">
          <Select
            value={monthName}
            onValueChange={(m) => setMonth(m)}
          >
            {monthOptions.map((opt) => (
              <SelectItem
                key={opt.value}
                value={opt.value}
                onClick={(m) => setMonth(m)}
              >
                {opt.label}
              </SelectItem>
            ))}
          </Select>

          <Select
            value={year.toString()}
            onValueChange={(y) => setYear(y)}
          >
            {yearOptions.map((y) => (
              <SelectItem
                key={y}
                value={y}
                onClick={(selectedYear) => setYear(selectedYear)}
              >
                {y}
              </SelectItem>
            ))}
          </Select>
        </div>

        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-gray-100 rounded-md"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div
            key={day}
            className="text-center text-xs font-medium text-gray-600"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {emptyDays.map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {days.map((day) => {
          const isSelected =
            selectedDate &&
            selectedDate.getDate() === day &&
            selectedDate.getMonth() === month &&
            selectedDate.getFullYear() === year

          return (
            <button
              key={day}
              onClick={() => handleDayClick(day)}
              className={`p-2 text-sm rounded-md transition-colors ${isSelected
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
                }`}
            >
              {day}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function CalendarPage() {
  return (
    <div className="w-full max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Calendar with Select</h1>
      <Calendar />
    </div>
  )
}