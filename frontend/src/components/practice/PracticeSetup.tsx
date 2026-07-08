import { useState, useEffect } from "react";
import { difficulties, practiceScopes } from "../../data/practiceData";
import DifficultyCard from "./DifficultyCard";
import ScopeCard from "./ScopeCard";
import {BookOpen,TriangleAlert, Compass, Globe, Hash, Clock3, ChartColumn } from 'lucide-react'
import QuestionSlider from "./QuestionSlider";


import {
  BrainCircuit,
  Flame,
  Mountain,
  Sparkles,
  Settings2,
  ArrowUp,
  Calendar,
} from "lucide-react";

export default function PracticeSetup(){
    const [scope, setScope]=useState("");
    const [difficulty, setDifficulty]=useState("");
    const [questionCount, setQuestionCount] = useState(0);
    const [loadingPreview, setLoadingPreview] = useState(false);

    const allSelected = scope !== "" && difficulty !== "" && questionCount > 0;

   useEffect(() => {

    if (!allSelected) return;

    setLoadingPreview(true);

    const timer = setTimeout(() => {
        setLoadingPreview(false);
    }, 800);

    return () => clearTimeout(timer);

}, [scope, difficulty, questionCount]);

    const difficultyIcons = {
  easy: <Flame className="w-7 h-7 text-emerald-400" />,
  medium: <ChartColumn className="w-7 h-7 text-sky-400" />,
  hard: <BrainCircuit className="w-7 h-7 text-rose-400" />,
  adaptive: <Sparkles className="w-7 h-7 text-violet-400" />,
};
const scopeIcons = {
  completed: <BookOpen className="w-10 h-10 text-violet-400" />,
  weak: <TriangleAlert className="w-10 h-10 text-amber-400" />,
  path: <Compass className="w-10 h-10 text-emerald-400" />,
  all: <Globe className="w-10 h-10 text-sky-400" />,
};

const scopeColors = {
  completed: "#a78bFA",
  weak: "#fbbf24",
  path: "#34d399",
  all: "#38bdf8",
};
const scopeMessage = {
  completed: "Reinforce concepts you've already mastered.",
  weak: "Focus on concepts with lower mastery.",
  path: "Continue progressing through your learning path.",
  all: "Practice across your entire curriculum.",
};

const difficultyMessage = {
  easy: "Questions will prioritize confidence building.",
  medium: "A balanced mix of conceptual and application questions.",
  hard: "Expect advanced, multi-step reasoning challenges.",
  adaptive: "Difficulty will adapt after every response.",
};

const sessionMessage = `${questionCount} questions • Approximately ${Math.round(
  questionCount * 0.75
)} minutes`;

const expectedOutcome = {
  completed: [
    "Increase recall speed",
    "Strengthen long-term retention",
    "Identify forgotten concepts",
  ],

  weak: [
    "Improve mastery in weak areas",
    "Reduce misconception risk",
    "Increase confidence",
  ],

  path: [
    "Prepare for upcoming topics",
    "Strengthen prerequisites",
    "Build learning momentum",
  ],

  all: [
    "Maintain overall mastery",
    "Balance strengths and weaknesses",
    "Improve curriculum-wide retention",
  ],
};
    return(
        
        <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="mb-12">

                <p className="uppercase tracking-[0.2em] text-cyan-400 font-semibold text-xl mb-3">
                    Practice Arena
                </p>

                <h1 className="text-6xl font-bold leading-tight mb-5">
                    Sharpen Your Skills
                </h1>

                <p className="text-slate-400 text-xl max-w-3xl leading-relaxed">
                    Reinforce concepts you've learned through adaptive practice tailored
                    to your current mastery.
                </p>

            </div>
            <div className="dashboard-card mb-16 overflow-hidden">

            <div className="grid grid-cols-2 lg:grid-cols-4">

                <div className="p-6 border-r border-slate-800">

                <div className="flex items-center gap-2">
                    <Flame className="w-7 h-7 text-rose-400" />
                    <p className="text-lg text-slate-300">Current Streak</p>
                </div>

                <p className="text-3xl font-bold text-rose-400 mt-2">
                    6 days
                </p>

                </div>

                <div className="p-6 border-r border-slate-800">

                <div className="flex items-center gap-2">
                    <ArrowUp className="w-7 h-7 text-cyan-400" />
                    <p className="text-lg text-slate-300">Average Mastery</p>
                </div>

                <p className="text-3xl text-cyan-400 font-bold mt-2">
                    64%
                </p>

                </div>

                <div className="p-6 border-r border-slate-800">

                <div className="flex items-center gap-2">
                    <TriangleAlert className="w-7 h-7 text-amber-400" />
                    <p className="text-lg text-slate-300">Weak Topics</p>
                </div>

                <p className="text-3xl font-bold text-amber-400 mt-2">
                    7
                </p>

                </div>

                <div className="p-6">

                <div className="flex items-center gap-2">
                    <Calendar className="w-7 h-7 text-green-400" />
                    <p className="text-lg text-slate-300">Last Practiced</p>
                </div>

                <p className="text-2xl text-emerald-400 font-semibold mt-2">
                    Today
                </p>

                </div>

            </div>

            </div>
           

            <div className="dashboard-card mt-12 p-8">

            {/* Header */}

            <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400 flex items-center justify-center">
                <Settings2 className="w-7 h-7 text-cyan-400" />
                </div>

                <div>
                <h2 className="text-3xl font-bold">
                    Configure Practice Session
                </h2>

                <p className="text-slate-400 mt-1">
                    Customize your training session.
                </p>
                </div>

            </div>

            <div className="border-t border-slate-800 my-8" />

            {/* Scope */}

            <section>

                <div className="flex items-start gap-4 mb-6">

                <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center font-semibold text-cyan-400">
                    1
                </div>

                <div>

                    <h3 className="text-2xl font-semibold">
                    Choose Scope
                    </h3>

                    <p className="text-slate-400">
                    Select the topics you want to focus on.
                    </p>

                </div>

                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                {practiceScopes.map((item) => (

                    <ScopeCard
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    count={item.count}
                    mastery={item.mastery}
                    icon={scopeIcons[item.id as keyof typeof scopeIcons]}
                    color={scopeColors[item.id as keyof typeof scopeColors]}
                    selected={scope === item.id}
                    onClick={() => setScope(item.id)}
                    />

                ))}

                </div>

            </section>

            <div className="border-t border-slate-800 my-10" />

            {/* Difficulty */}

            <section>

                <div className="flex items-start gap-4 mb-6">

                <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center font-semibold text-cyan-400">
                    2
                </div>

                <div>

                    <h3 className="text-2xl font-semibold">
                    Difficulty
                    </h3>

                    <p className="text-slate-400">
                    Choose how challenging today's session should be.
                    </p>

                </div>

                </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                {difficulties.map((item) => (

                    <DifficultyCard
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    icon={difficultyIcons[item.id as keyof typeof difficultyIcons]}
                    selected={difficulty === item.id}
                    onClick={() => setDifficulty(item.id)}
                    />

                ))}

                </div>

            </section>

            <div className="border-t border-slate-800 my-10" />

            {/* Session Length */}

            <section>

                <div className="flex items-start gap-4 mb-6">

                <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center font-semibold text-cyan-400">
                    3
                </div>

                <div>

                    <h3 className="text-2xl font-semibold">
                    Session Length
                    </h3>

                    <p className="text-slate-400">
                    Select how many questions you'd like to answer.
                    </p>

                </div>

                </div>

                <div className="grid lg:grid-cols-4 gap-8 items-center">

                <div className="lg:col-span-3">

                    <QuestionSlider
                    value={questionCount}
                    onChange={setQuestionCount}
                    />

                </div>

                {/* Summary Card */}

                <div className="dashboard-card p-6">

                    {questionCount > 0 ? (
                        <>
                        <p className="text-4xl font-bold mb-2">
                        {questionCount} Questions
                        </p>

                        <p className="text-cyan-400 font-medium mb-3">
                        ≈ {Math.round(questionCount * 0.75)} mins
                        </p>

                        <p className="text-slate-400">
                        Estimated session time
                        </p>
                        </>
                    ) : (
                        <p className="text-slate-300 text-sm">
                        Select a count to see your estimate.
                        </p>
                    )}

                </div>

                </div>

            </section>

            {allSelected && (
            <>
            <div className="border-t border-slate-800 my-10" />

            {/* Summary */}

            <section>

                <div className="dashboard-card p-6">

            {/* Header */}

            <div className="flex items-center gap-3 mb-6">

                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-cyan-400" />
                </div>

                <div>

                <h3 className="text-2xl font-semibold ">
                    Today's Practice
                </h3>

                <p className="text-slate-400">
                    Here's what your training session looks like.
                </p>

                </div>

            </div>

            {loadingPreview ? (

                <div className="py-8">

                    <p className="text-cyan-400 font-medium mb-6">
                        Personalizing your practice session...
                    </p>

                    <div className="space-y-4">

                        <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                            <div className="h-full w-2/3 bg-linear-to-r from-oceanBlue to-oceanGreen animate-pulse" />
                        </div>

                        <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                            <div className="h-full w-1/2 bg-linear-to-r from-oceanBlue to-oceanGreen animate-pulse" />
                        </div>

                        <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                            <div className="h-full w-4/5 bg-linear-to-r from-oceanBlue to-oceanGreen animate-pulse" />
                        </div>

                    </div>

                    <p className="text-sm text-slate-500 mt-6">
                        Selecting questions based on your mastery...
                    </p>

                </div>

            ) : (

                <>

                {/* Session Summary */}

                <div className="grid md:grid-cols-4 gap-6">

                    {/* Scope */}

                    <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">

                        {scopeIcons[scope as keyof typeof scopeIcons]}

                    </div>

                    <div>

                        <p className="text-sm text-slate-300">
                        Scope
                        </p>

                        <p className="font-semibold">
                        {practiceScopes.find(s => s.id === scope)?.title}
                        </p>

                    </div>

                    </div>

                    {/* Difficulty */}

                    <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center">

                        {difficultyIcons[difficulty as keyof typeof difficultyIcons]}

                    </div>

                    <div>

                        <p className="text-sm text-slate-300">
                        Difficulty
                        </p>

                        <p className="font-semibold capitalize">
                        {difficulty}
                        </p>

                    </div>

                    </div>

                    {/* Questions */}

                    <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">

                        <Hash className="w-6 h-6 text-emerald-400" />

                    </div>

                    <div>

                        <p className="text-sm text-slate-300">
                        Questions
                        </p>

                        <p className="font-semibold">
                        {questionCount}
                        </p>

                    </div>

                    </div>

                    {/* Time */}

                    <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center">

                        <Clock3 className="w-6 h-6 text-sky-400" />

                    </div>

                    <div>

                        <p className="text-sm text-slate-300">
                        Est. Time
                        </p>

                        <p className="font-semibold">
                        ≈ {Math.round(questionCount * 0.75)} mins
                        </p>

                    </div>

                    </div>

                </div>

                {/* Preview */}

                <div className="mt-8 rounded-xl border border-cyan-500/15 bg-cyan-500/5 p-6">

                    <h4 className="text-lg font-semibold text-cyan-300 mb-5">
                        What to Expect
                    </h4>

                    <div className="space-y-4">

                        <div className="flex gap-3">

                            <span className="text-cyan-400">●</span>

                            <p className="text-slate-300">
                                {scopeMessage[scope as keyof typeof scopeMessage]}
                            </p>

                        </div>

                        <div className="flex gap-3">

                            <span className="text-cyan-400">●</span>

                            <p className="text-slate-300">
                                {difficultyMessage[difficulty as keyof typeof difficultyMessage]}
                            </p>

                        </div>

                        <div className="flex gap-3">

                            <span className="text-cyan-400">●</span>

                            <p className="text-slate-300">
                                {sessionMessage}
                            </p>

                        </div>

                    </div>

                    <div className="border-t border-cyan-500/10 my-6"></div>

                    <h4 className="text-lg font-semibold mb-4 text-cyan-400">
                        Expected Outcome
                    </h4>

                    <div className="space-y-3">

                        {expectedOutcome[scope as keyof typeof expectedOutcome].map((item) => (

                            <div
                                key={item}
                                className="flex items-center gap-3"
                            >

                                <span className="text-emerald-400">
                                    ✓
                                </span>

                                <p className="text-slate-300">
                                    {item}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

                </>

            )}

            </div>

            </section>
            </>
            )}

            </div>

            <div className="flex justify-center">

                <button className="btn-ocean mt-8 px-12 py-4 text-lg hover:scale-[1.02] transition-transform mt-5">

                Start Practice →

                </button>

            </div>
        </div>
    )
}