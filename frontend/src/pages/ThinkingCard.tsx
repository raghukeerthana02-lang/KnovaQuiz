import {
  Brain,
  BookOpen,
  Network,
  Sparkles,
  CheckCircle2,
} from "lucide-react"
import { useEffect, useState } from "react"

const steps = [
  {
    icon: Brain,
    text: "Understanding your selected concepts...",
    delay: 900,
  },
  {
    icon: Network,
    text: "Finding prerequisite relationships...",
    delay: 1700,
  },
  {
    icon: BookOpen,
    text: "Organizing curriculum graph...",
    delay: 1100,
  },
  {
    icon: Sparkles,
    text: "Preparing your learning workspace...",
    delay: 2200,
  },
]

type Props = {
  onComplete: () => void
}

export default function ThinkingCard({
  onComplete,
}: Props) {
  const [visibleSteps, setVisibleSteps] = useState(0)

  useEffect(() => {
    if (visibleSteps < steps.length) {
      const timer = setTimeout(() => {
        setVisibleSteps((prev) => prev + 1)
      }, steps[visibleSteps].delay)

      return () => clearTimeout(timer)
    }

    // Last step has turned green.
    // Wait 1 second before revealing the study plan.
    const finishTimer = setTimeout(() => {
      onComplete()
    }, 1000)

    return () => clearTimeout(finishTimer)
  }, [visibleSteps, onComplete])

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="dashboard-card p-12">
        <h1 className="text-4xl font-bold mb-3">
          Building Your Learning Journey
        </h1>

        <p className="text-slate-400 mb-12">
          Creating an adaptive roadmap based on your selected concepts.
        </p>

        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon

            const completed = index < visibleSteps
            const active = index === visibleSteps

            return (
              <div
                key={step.text}
                className={`
                  flex
                  items-center
                  gap-4
                  transition-all
                  duration-500
                  ${
                    completed || active
                      ? "opacity-100"
                      : "opacity-20"
                  }
                `}
              >
                {completed ? (
                  <CheckCircle2
                    size={24}
                    className="text-emerald-400"
                  />
                ) : (
                  <Icon
                    size={24}
                    className={
                      active
                        ? "text-cyan-400 animate-pulse"
                        : "text-cyan-400"
                    }
                  />
                )}

                <span className="text-lg">
                  {step.text}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}