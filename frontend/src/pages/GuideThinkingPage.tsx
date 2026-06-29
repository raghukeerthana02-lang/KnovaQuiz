import { Brain, BookOpen, Network, Sparkles, CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const steps = [
  {
    icon: Brain,
    text: "Understanding your selected concepts...",
  },
  {
    icon: Network,
    text: "Finding prerequisite relationships...",
  },
  {
    icon: BookOpen,
    text: "Organizing curriculum graph...",
  },
  {
    icon: Sparkles,
    text: "Building your personalized roadmap...",
  },
]

export default function GuideThinkingPage() {
  const [visibleSteps, setVisibleSteps] = useState(0)

  const navigate = useNavigate()

  useEffect(() => {
    if (visibleSteps < steps.length) {
      const timer = setTimeout(() => {
        setVisibleSteps((prev) => prev + 1)
      }, 900)

      return () => clearTimeout(timer)
    }

    const redirect = setTimeout(() => {
      navigate("/guide/roadmap")
    }, 1500)

    return () => clearTimeout(redirect)
  }, [visibleSteps, navigate])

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
                  completed
                    ? "opacity-100"
                    : "opacity-20"
                }
                `}
              >

                {completed ? (
                  <CheckCircle2
                    className="text-emerald-400"
                    size={24}
                  />
                ) : (
                  <Icon
                    className="text-cyan-400"
                    size={24}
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