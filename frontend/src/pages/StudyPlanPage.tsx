import { useState } from "react"
import { useLocation } from "react-router-dom"
import ThinkingCard from "../components/studyplan/ThinkingCard"
import StudyPlan from "../components/studyplan/StudyPlan"
import { clusters } from "../components/guide/guideData"

const allTopics = clusters.flatMap((c) => c.topics)

export default function StudyPlanPage() {
  const [thinking, setThinking] = useState(true)
  const location = useLocation()

  const selectedNames: string[] = location.state?.selectedTopics ?? []
  const selectedTopics = selectedNames
    .map((name) => allTopics.find((t) => t.name === name))
    .filter((t): t is NonNullable<typeof t> => t !== undefined)

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {thinking ? (
        <ThinkingCard onComplete={() => setThinking(false)} />
      ) : (
        <StudyPlan selectedTopics={selectedTopics} />
      )}
    </div>
  )
}
