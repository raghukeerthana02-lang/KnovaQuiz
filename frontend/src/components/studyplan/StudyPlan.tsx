import { ArrowRight, Clock3 } from "lucide-react"

type Topic = {
  name: string
  description: string
  difficulty: string
  time: string
  tag: string
}

type Props = {
  selectedTopics: Topic[]
}

const tagColors = {
  Foundational: "bg-emerald-500/15 text-emerald-300",
  Pattern: "bg-violet-500/15 text-violet-300",
  Technique: "bg-amber-500/15 text-amber-300",
  "Data Structure": "bg-cyan-500/15 text-cyan-300",
  Algorithm: "bg-violet-500/15 text-violet-300",
  Model: "bg-indigo-500/15 text-indigo-300",
}

const difficultyColors = {
  Easy: "text-emerald-400",
  Medium: "text-yellow-300",
  Hard: "text-rose-400",
}

export default function StudyPlan({ selectedTopics }: Props) {
  return (
    <div className="max-w-6xl mx-auto">

      <h1 className="text-5xl font-bold mb-3 text-center">
        Your Study Plan
      </h1>

      <p className="text-slate-400 text-center">
        Here's the study plan based on the concepts you've selected.
      </p>

      <p className="text-slate-500 italic text-center mb-10">
        You can reorder or expand it later as you progress.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {selectedTopics.map((topic, index) => {
          const isLastAlone = selectedTopics.length % 2 !== 0 && index === selectedTopics.length - 1
          return (
          <div
            key={topic.name}
            className={`dashboard-card p-6${isLastAlone ? " md:col-span-2 md:w-[calc(50%-0.75rem)] md:justify-self-center" : ""}`}
          >

            <div
              className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${tagColors[topic.tag as keyof typeof tagColors]}`}
            >
              {topic.tag}
            </div>

            <h2 className="text-2xl font-semibold mb-6">
              {topic.name}
            </h2>

            <p className="text-slate-300 leading-7 text-[15px] mb-8">
              {topic.description}
            </p>

            <div className="h-px bg-white/10 my-6" />

            <div className="space-y-5">
              <div>
                <p className="text-sm text-slate-400">Difficulty</p>
                <p className={difficultyColors[topic.difficulty as keyof typeof difficultyColors]}>
                  {topic.difficulty}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Estimated Time</p>
                <div className="flex items-center gap-2">
                  <Clock3 className="text-cyan-400" size={16} />
                  {topic.time}
                </div>
              </div>
            </div>

          </div>
          )
        })}
      </div>

      <button className="btn-ocean mt-10 mx-auto flex items-center gap-2 px-8 py-4">
        Start Learning
        <ArrowRight size={18} />
      </button>

    </div>
  )
}
