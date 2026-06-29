import { useState } from "react"
import ThinkingCard from "./ThinkingCard"

export default function StudyPlanPage() {
  const [thinking, setThinking] = useState(true)

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {thinking ? (
        <ThinkingCard
          onComplete={() => setThinking(false)}
        />
      ) : (
        <div className="flex justify-center items-center h-[70vh] text-xl text-slate-300">
          Study Plan Coming Soon
        </div>
      )}
    </div>
  )
}