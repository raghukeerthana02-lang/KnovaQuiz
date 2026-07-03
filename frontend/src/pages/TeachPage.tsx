import ConfidenceCard from "../components/teach/ConfidenceCard"
import WhyItMatters from "../components/teach/WhyItMatters"
import CommonMistake from "../components/teach/CommonMistake"
import { useState, Fragment } from "react"
import { CheckCircle2, ArrowRight, BookOpen, Lightbulb, FlaskConical, Target } from "lucide-react"

const sections = ["definition", "Why it works", "example", "practice"]

const lesson = {
  microtopic: "Addition",
  lessons: {
    definition: "Addition combines two or more numbers to make a total. ",
    "Why it works": "Think of putting objects together into one group.",
    example: "2 + 3 = 5",
    practice: "Try solving 7 + 6 = ?",
  },
  suggestedNextStep: "Try medium questions next",
  practiceQuestions: [
    {
      id: 1,
      question: "What is 4 + 5?",
      options: ["7", "8", "9", "10"],
      answer: "9",
      explanation: "Addition combines quantities together. Starting with 4 and adding 5 gives a total of 9."
    },
    {
      id: 2,
      question: "What is 5 - 2?",
      options: ["1", "2", "3", "4"],
      answer: "3",
      explanation: "Subtraction removes quantity. Starting with 5 and taking away 2 leaves 3."
    }
  ]
}

const practiceQuestion = {
  question: "What is 7 + 6?",
  options: [11, 12, 13, 14],
  answer: 13,
  explanation: "Addition combines the two numbers together. Counting up 6 from 7 gives a total of 13.",
}

// Reusable 2x2 quiz option grid
function QuizGrid<T extends string | number>({
  options,
  selected,
  onSelect,
  submitted,
  correctAnswer,
  disabled = false,
  allowRetry = false,
}: {
  options: T[]
  selected: T | null
  onSelect: (o: T) => void
  submitted?: boolean
  correctAnswer?: T
  disabled?: boolean
  allowRetry?: boolean
}) {
  return (
    <div className="grid grid-cols-2 gap-3 mt-6 max-w-2xl mx-auto">
      {options.map((option, i) => {
        const isSelected = selected === option
        const isCorrect = submitted && option === correctAnswer
        const isWrong = submitted && isSelected && option !== correctAnswer

        return (
          <button
            key={String(option)}
            onClick={() => !disabled && (!submitted || allowRetry) && onSelect(option)}
            disabled={disabled || (submitted && !allowRetry)}
            style={
              isCorrect ? { background: "rgba(16,185,129,0.1)", borderColor: "rgba(16,185,129,0.6)" }
              : isWrong ? { background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.6)" }
              : isSelected ? { background: "rgba(6,182,212,0.1)", borderColor: "rgb(34,211,238)" }
              : {}
            }
            className="dashboard-card flex items-center gap-4 p-4 text-left transition-all"
          >
            <span className={`
              flex-shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-sm font-semibold
              ${isCorrect
                ? "bg-emerald-500 text-white"
                : isWrong
                ? "bg-red-500 text-white"
                : isSelected
                ? "bg-cyan-500 text-white"
                : "bg-white/10 text-slate-400"
              }
            `}>
              {isCorrect ? "✓" : isWrong ? "✕" : i + 1}
            </span>
            <span className="text-sm leading-snug">{option}</span>
          </button>
        )
      })}
    </div>
  )
}

export default function TeachPage() {
  const [activeSection, setActiveSection] = useState("definition")
  const [slideDirection, setSlideDirection] = useState<"forward" | "backward">("forward")
  const [completedSections, setCompletedSections] = useState<string[]>([])

  const goToSection = (section: string) => {
    const dir = sections.indexOf(section) >= sections.indexOf(activeSection) ? "forward" : "backward"
    setSlideDirection(dir)
    setActiveSection(section)
  }

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const [quickAnswers, setQuickAnswers] = useState<(string | null)[]>(
    Array(lesson.practiceQuestions.length).fill(null)
  )

  const markCompleted = () => {
    if (!completedSections.includes(activeSection)) {
      setCompletedSections([...completedSections, activeSection])
    }
    const currentIndex = sections.indexOf(activeSection)
    if (currentIndex < sections.length - 1) {
      goToSection(sections[currentIndex + 1])
    }
  }

  const sectionIcons = {
    definition: BookOpen,
    "Why it works": Lightbulb,
    example: FlaskConical,
    practice: Target,
  }
  const ActiveIcon = sectionIcons[activeSection as keyof typeof sectionIcons]

  const score = lesson.practiceQuestions.filter(
    (q, index) => q.answer === quickAnswers[index]
  ).length

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <p className="text-sm text-slate-400 mb-2">
        Math Basics &gt; {lesson.microtopic}
      </p>
      <h1 className="text-5xl font-bold mb-3">{lesson.microtopic}</h1>
      <p className="text-slate-300 mb-10">Learn the concept before moving to harder questions.</p>

      <div className="grid gap-6">
        {/* Step stepper */}
        <div className="dashboard-card p-4 mb-2">
          <div className="flex items-center px-6">
            {sections.map((section, index) => {
              const completed = completedSections.includes(section)
              const active = activeSection === section
              return (
                <Fragment key={section}>
                  <button
                    onClick={() => goToSection(section)}
                    className={`
                      flex items-center gap-3 transition-all shrink-0 px-4 py-2 rounded-xl
                      ${active
                        ? "border border-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.25)] bg-cyan-500/10"
                        : "border border-transparent hover:text-cyan-300"
                      }
                    `}
                  >
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                      ${completed ? "bg-emerald-500 text-white" : active ? "bg-cyan-500 text-white" : "bg-white/10 text-slate-400"}
                    `}>
                      {completed ? "✓" : index + 1}
                    </div>
                    <span className="capitalize font-medium">{section}</span>
                  </button>
                  {index !== sections.length - 1 && (
                    <div className="flex-1 h-px bg-white/10 mx-4" />
                  )}
                </Fragment>
              )
            })}
          </div>
        </div>

        {/* Content card */}
        <div key={activeSection} className={`dashboard-card p-8 flex flex-col min-h-75 ${slideDirection === "forward" ? "section-slide-in-left" : "section-slide-in-right"}`}>
          <div className="flex items-center gap-3 mb-6">
            <ActiveIcon size={28} className="text-cyan-400" />
            <h2 className="text-3xl font-bold">
              {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
            </h2>
          </div>

          {activeSection === "practice" ? (
            <div>
              <p className="text-center text-lg font-semibold leading-snug max-w-xl mx-auto">
                {practiceQuestion.question}
              </p>

              <QuizGrid
                options={practiceQuestion.options}
                selected={selectedAnswer}
                onSelect={(o) => {
                  setSelectedAnswer(o)
                  setSubmitted(true)
                  if (o === practiceQuestion.answer && !completedSections.includes("practice")) {
                    setCompletedSections([...completedSections, "practice"])
                  }
                }}
                submitted={submitted}
                correctAnswer={practiceQuestion.answer}
              />

              {submitted && selectedAnswer !== practiceQuestion.answer && (
                <div className="mt-4 max-w-2xl mx-auto border-l-2 border-cyan-400 pl-4 text-slate-300 text-sm">
                  {practiceQuestion.explanation}
                </div>
              )}

            </div>
          ) : (
            <div className="text-slate-300 leading-relaxed text-lg flex-1">
              {lesson.lessons[activeSection as keyof typeof lesson.lessons]}
              {activeSection === "definition" && (
                <WhyItMatters text="Addition is the foundation of arithmetic. You'll use it in everything from basic calculations to machine learning." />
              )}
              {activeSection === "Why it works" && (
                <CommonMistake text="Many learners confuse addition with repeated multiplication. Addition combines values once." />
              )}
            </div>
          )}

          {completedSections.includes(activeSection) ? (
              <button
                disabled
                className="mt-6 w-fit px-6 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center gap-2"
              >
                <CheckCircle2 size={18} />
                Completed
              </button>
            ) : (
              <button
                onClick={markCompleted}
                disabled={activeSection === "practice" && !submitted}
                className="btn-ocean mt-6 w-fit px-6 py-3 flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Got It <ArrowRight size={18} />
              </button>
            )}
        </div>
      </div>
      <div className="flex items-center gap-4 my-10">
        <div className="flex-1 h-px bg-white/10" />
        <p className="text-sm text-slate-200 shrink-0">Ready to test yourself?</p>
        <div className="flex-1 h-px bg-white/10" />
    </div>

      {/* Knowledge check */}
      <div className="dashboard-card p-6 mt-8">
        <div className="flex items-center gap-2 mb-6">
          <Target className="mt-0.5 text-cyan-400" />
          <h2 className="text-2xl font-semibold">Knowledge Check</h2>
        </div>

        <div className="space-y-10">
          {lesson.practiceQuestions.map((question, qIndex) => (
            <div key={question.id}>
              <p className="text-center text-lg font-semibold leading-snug max-w-xl mx-auto">
                {question.question}
              </p>

              <QuizGrid
                options={question.options}
                selected={quickAnswers[qIndex]}
                onSelect={(option) => {
                  const updated = [...quickAnswers]
                  updated[qIndex] = option
                  setQuickAnswers(updated)
                }}
                submitted={quickAnswers[qIndex] !== null}
                correctAnswer={question.answer}
              />

              {quickAnswers[qIndex] !== null && quickAnswers[qIndex] !== question.answer && (
                <div className="mt-4 max-w-2xl mx-auto border-l-2 border-cyan-400 pl-4 text-slate-300 text-sm">
                  {question.explanation}
                </div>
              )}
            </div>
          ))}
        </div>

        {quickAnswers.every(ans => ans !== null) && (
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
            <p className="text-slate-300">
              {score === 2
                ? "Ready for medium questions →"
                : score === 1
                ? "Try another easy question."
                : "Review the lesson again before continuing."}
            </p>
            <span className={`
              px-4 py-2 rounded-full font-semibold text-sm
              ${score === 2 ? "bg-emerald-500/10 text-emerald-400"
                : score === 1 ? "bg-yellow-500/10 text-yellow-400"
                : "bg-red-500/10 text-red-400"}
            `}>
              {score}/{lesson.practiceQuestions.length} Correct
            </span>
          </div>
        )}
      </div>

      {quickAnswers.every(ans => ans !== null) && <ConfidenceCard />}
    </div>
  )
}