import { Card } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import React, { useState } from "react";
export function MyComponent() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Card className="flex flex-col text-center">
    <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-lg border"

      />

      )
    </Card>
  )
}
