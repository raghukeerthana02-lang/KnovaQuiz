import LessonCard from "../components/teach/LessonCard"
import { useState } from "react"

import { CheckCircle2, Circle, ArrowRight, BookOpen, Lightbulb, FlaskConical, Target, PartyPopper, Zap } from "lucide-react"
const sections=[
    "definition",
  "intuition",
  "example",
  "practice",
]



const lesson = {
  microtopic: "Addition",

  lessons: {
    definition:
      "Addition combines two or more numbers to make a total. ",

    intuition:
      "Think of putting objects together into one group.",

    example:
      "2 + 3 = 5",

    practice:
      "Try solving 7 + 6 = ?",
  },

  suggestedNextStep:
    "Try medium questions next",

  practiceQuestions: [
        {
        id:1,
        question:"What is 4 + 5?",
        options:["7","8","9","10"],
        answer:"9",
        explanation:
            "Addition combines quantities together. Starting with 4 and adding 5 gives a total of 9."
        },
        {
        id:2,
        question:"What is 5 - 2?",
        options:["1","2","3","4"],
        answer:"3",
        explanation:
            "Subtraction removes quantity. Starting with 5 and taking away 2 leaves 3."
        }
    ]
}
export default function TeachPage(){
    const [activeSection, setActiveSection] =
  useState("definition") 
    const [completedSections, setCompletedSections]=useState<string[]>([])
    const markCompleted = () => {
        if (!completedSections.includes(activeSection)) {
            setCompletedSections([
            ...completedSections,
            activeSection,
            ])
        }

        const currentIndex =
            sections.indexOf(activeSection)

        if (currentIndex < sections.length - 1) {
            setActiveSection(
            sections[currentIndex + 1]
            )
        }
        }
    const sectionIcons = {
        definition: BookOpen,
        intuition: Lightbulb,
        example: FlaskConical,
        practice: Target,
    }
    const ActiveIcon =
  sectionIcons[
    activeSection as keyof typeof sectionIcons
  ]
  const [selectedAnswer, setSelectedAnswer]=useState<number|null>(null)
  const [submitted, setSubmitted] =
  useState(false)
  const [quickAnswers,setQuickAnswers]=useState<(string|null)[]>(
  Array(lesson.practiceQuestions.length).fill(null)
)

const [showQuickResults,setShowQuickResults]=useState(false)
  const practiceQuestion={
    question: "What is 7 + 6 ?",
    options: [11, 12, 13, 14],
    answer: 13,
  }
  const score = lesson.practiceQuestions.filter(
(q,index)=>q.answer===quickAnswers[index]
).length
    return(
        <div className="max-w-6xl mx-auto px-6 py-10">
            <p className="text-sm text-slate-400 mb-2">
                Math Basics &gt; {lesson.microtopic}
            </p>
            <h1 className="text-5xl font-bold mb-3">
                {lesson.microtopic}
            </h1>
            <p className="text-slate-300 mb-10">
                Learn the concept before moving to harder questions.
            </p>
            <div className="grid gap-6">
                <div className="grid lg:grid-cols-[260px_1fr] gap-6">
                    <div className="dashboard-card p-4 h-fit">

                        <h3 className="font-semibold mb-4">
                            Learning Path
                        </h3>
                        <div className="h-px bg-white/25 mb-6" />
                        <div className="space-y-2">

                            {sections.map((section) => (
                                <div
                                    key={section}
                                    onClick={() => setActiveSection(section)}
                                    className={`
                                        flex items-center gap-3
                                        rounded-xl
                                        p-3
                                        cursor-pointer
                                        transition
                                        ${
                                            activeSection === section
                                                ? "bg-cyan-500/10 border border-cyan-500/30"
                                                : "hover:bg-white/5"
                                        }
                                    `}
                                >
                                    {completedSections.includes(section) ? (
                                        <CheckCircle2
                                            size={16}
                                            className="text-emerald-400"
                                        />
                                    ) : (
                                        <Circle
                                            size={16}
                                            className="text-slate-500"
                                        />
                                    )}
                                    <span>
                                        {section.charAt(0).toUpperCase() +
                                        section.slice(1)}
                                    </span>
                                </div>
                            ))}

                            </div>

                        </div>
                        <div className="dashboard-card p-8 flex flex-col">
                            <div className="flex items-center gap-3 mb-6">

                                <ActiveIcon
                                    size={28}
                                    className="text-cyan-400"
                                />

                                <h2 className="text-3xl font-bold">
                                    {activeSection.charAt(0).toUpperCase() +
                                    activeSection.slice(1)}
                                </h2>

                            </div>
                            {activeSection === "practice" ? (
                                <div className="space-y-4">
                                    <h3 className="text-xl font-semibold">
                                        {practiceQuestion.question}
                                    </h3>
                                    {practiceQuestion.options.map((option) => (
                                        <button
                                            key={option}
                                            onClick={() => { setSelectedAnswer(option); setSubmitted(false) }}
                                            className={`
                                                w-full
                                                text-left
                                                p-4
                                                rounded-xl
                                                border
                                                transition
                                                ${
                                                    selectedAnswer === option
                                                        ? "border-cyan-400 bg-cyan-500/10"
                                                        : "border-white/10"
                                                }
                                            `}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                    <button
                                        onClick={() => {
                                            setSubmitted(true)
                                            if (
                                                selectedAnswer === practiceQuestion.answer &&
                                                !completedSections.includes("practice")
                                            ) {
                                                setCompletedSections([...completedSections, "practice"])
                                            }
                                        }}
                                        disabled={selectedAnswer === null}
                                        className="
                                            mt-6
                                            px-6
                                            py-3
                                            rounded-xl
                                            bg-gradient-to-r
                                            from-oceanBlue
                                            to-oceanGreen
                                        "
                                    >
                                        Submit Answer
                                    </button>
                                    {submitted && (
                                    selectedAnswer === practiceQuestion.answer ? (
                                        <div className="
                                        mt-4
                                        p-4
                                        rounded-xl
                                        border
                                        border-emerald-500/30
                                        bg-emerald-500/10
                                        ">
                                        <div className="flex flex-wrap gap-2">
                                        Correct! 
                                        <PartyPopper size={20}/>
                                        </div>
                                        </div>
                                    ) : (
                                        <div className="
                                        mt-4
                                        p-4
                                        rounded-xl
                                        border
                                        border-red-500/30
                                        bg-red-500/10
                                        ">
                                        Incorrect.
                                        </div>
                                    )
                                    )}
                                </div>
                            ) : (
                                <p className="text-slate-300 leading-relaxed text-lg">
                                    {lesson.lessons[activeSection as keyof typeof lesson.lessons]}
                                </p>
                            )}
                            {activeSection !== "practice" && (
                                completedSections.includes(activeSection) ? (
                                <button
                                    disabled
                                    className="
                                    mt-auto
                                    w-fit
                                    px-6
                                    py-3
                                    rounded-xl
                                    bg-emerald-500/15
                                    border
                                    border-emerald-500/30
                                    text-emerald-400
                                    flex
                                    items-center
                                    gap-2
                                    "
                                >
                                    <CheckCircle2 size={18} />
                                    Completed
                                </button>
                                ) : (
                                <button
                                    onClick={markCompleted}
                                    className="
                                    mt-auto
                                    w-fit
                                    px-6
                                    py-3
                                    rounded-xl
                                    bg-gradient-to-r
                                    from-oceanBlue
                                    to-oceanGreen
                                    flex
                                    items-center
                                    gap-2
                                    "
                                >
                                    Got It
                                    <ArrowRight size={18} />
                                </button>
                                )
                            )}
                        </div>
                </div>
            </div>
            <div className="dashboard-card p-6 mt-8">
                <div className="flex nowrap gap-2">
                    <Zap className="mt-1 text-cyan-400"/>
                    <h2 className="text-2xl font-semibold mb-6">
                        Quick Practice                    
                    </h2>
                    
                </div>
                
                <div className="space-y-6">
                    {lesson.practiceQuestions.map((question)=>(
                        <div
                          key={question.id}
                          className="border border-white/10 rounded-xl p-5"
                        >
                            <p className="font-medium mb-4">
                                {question.question}
                            </p>
                            <div className="grid gap-2">
                                {question.options.map((option)=>(
                                    <button
                                key={option}
                                onClick={()=>{
                                    const updated=[...quickAnswers]
                                    updated[question.id-1]=option
                                    setQuickAnswers(updated)
                                    setShowQuickResults(false)
                                }}
                                className={`
                                text-left
                                px-4
                                py-3
                                rounded-lg
                                border
                                transition

                                ${
                                quickAnswers[question.id-1]===option
                                ?"border-cyan-400 bg-cyan-500/10"
                                :"border-white/10 hover:border-cyan-400/40 hover:bg-white/5"
                                }
                                `}
                                >{option}</button>
                                ))}
                        </div>
                    </div>
                ))}
                

{quickAnswers.every(ans=>ans!==null) && (

<button
onClick={()=>setShowQuickResults(true)}
className="
mt-6
px-6
py-3
rounded-xl
bg-gradient-to-r
from-oceanBlue
to-oceanGreen
"
>
Submit Answers
</button>

)}

</div>
        </div>
        {showQuickResults && (
            <div className="dashboard-card p-6 mt-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold">
                        Quick Practice Results
                    </h2>
                    <span
                        className={`
                            px-4 py-2 rounded-full
                            ${
                                score === 2
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : score === 1
                                    ? "bg-yellow-500/10 text-yellow-400"
                                    : "bg-red-500/10 text-red-400"
                            }
                        `}
                    >
                        {score}/2 Correct
                    </span>
                </div>
                {lesson.practiceQuestions.map((q, index) => {
                    const correct = q.answer === quickAnswers[index]
                    return (
                        <div
                            key={q.id}
                            className="border border-white/10 rounded-xl p-5 mb-5"
                        >
                            <div className="flex gap-3 items-center mb-3">
                                {correct
                                    ? <CheckCircle2 className="text-emerald-400" />
                                    : <Circle className="text-red-400" />
                                }
                                <p className="font-medium">{q.question}</p>
                            </div>
                            {correct ? (
                                <p className="text-emerald-400">Correct!</p>
                            ) : (
                                <>
                                    <p className="text-slate-400">Your answer: {quickAnswers[index]}</p>
                                    <p className="text-emerald-400 mt-2">Correct answer: {q.answer}</p>
                                    <div className="mt-4 border-l-2 border-cyan-400 pl-4 text-slate-300">
                                        {q.explanation}
                                    </div>
                                </>
                            )}
                        </div>
                    )
                })}
                <div className="mt-6 border-t border-white/10 pt-6">
                    <h3 className="font-semibold mb-2">Analysis:</h3>
                    <p className="text-slate-300">
                        {score === 2
                            ? "Ready for medium questions →"
                            : score === 1
                            ? "Try another easy question."
                            : "Review the lesson again before continuing."
                        }
                    </p>
                </div>
            </div>
        )}
        <div className="dashboard-card p-6 mt-8">
            <h2 className="text-2xl font-semibold mb-4">
                Recommended Next Step
            </h2>
            <p className="text-slate-300 mb-6">
                {lesson.suggestedNextStep}
            </p>
            <button
          className="
            px-6
            py-3
            rounded-xl
            bg-gradient-to-r
            from-oceanBlue
            to-oceanGreen
            font-medium
          "
        >
          Start Practice →
        </button>
        </div>
        </div>
    )
}
