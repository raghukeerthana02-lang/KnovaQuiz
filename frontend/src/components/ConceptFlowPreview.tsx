import { useState, useEffect, useRef } from "react" 
import StatsPanel from "../components/StatsPanel"
import { Lock, Unlock } from "lucide-react"



type Status =
  | "complete"
  | "current"
  | "unlocked"
  | "locked"

type NodeProps = {
  title: string
  mastery?: number
  status?: Status
}

const steps = [
  {
    addition: "complete",
    multiplication: "current",
    division: "unlocked",
    fractions: "locked"
  },
  {
    addition: "complete",
    multiplication: "complete",
    division: "current",
    fractions: "locked"
  },
  {
    addition: "complete",
    multiplication: "complete",
    division: "complete",
    fractions: "current"
  }
] as const
const nextlabels=[
    "Medium Practice",
    "Concept Reinforcement",
    "Challenge Questions"
]



function Node({ title, mastery, status }: NodeProps) {
  let border = "border-slate-700"
  let text = "text-slate-300"

  if (status === "complete") {
    border = "border-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.35)]"
    text = "text-emerald-300"
  }
  if (status === "current") {
    border = "border-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.55)] animate-pulse"
    text = "text-sky-300"
  }
  if (status === "unlocked") {
    border = "border-sky-400/40"
    text = "text-slate-300"
  }
  if (status === "locked") {
    border = "border-slate-700 opacity-60"
    text = "text-slate-600"
  }
  return (
    <div className={`px-6 py-4 rounded-xl border ${border} ${status === "current" ? "bg-[#17324f]" : "bg-[#13283f]"} ${status !== "locked" ? "transition-all duration-500 ease-out hover:scale-[1.03]" : ""}`}>
       
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-center">

          {status === "complete" && (
            <span className="w-9 h-9 rounded-full border border-emerald-400 flex items-center justify-center text-base text-emerald-300">
              ✓
            </span>
          )}

          {status === "current" && (
            <span className="relative w-9 h-9">
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 animate-pulse opacity-80" />
              <span className="absolute inset-[3px] rounded-full bg-[#13283f]" />
            </span>
          )}

          {status === "unlocked" && (
            <Unlock size={22} className="text-sky-300/70"/>
          )}

          {status === "locked" && (
            <Lock size={22} className="text-slate-500"/>
          )}

        </div>

        <div>
          <div className={`font-semibold ${text}`}>{title}</div>
          {mastery !== undefined && (
            <div className="text-xs mt-1 text-slate-400 whitespace-nowrap">Mastery: {mastery}%</div>
          )}
          {status === "locked" && (
            <div className="text-xs mt-1 text-slate-400">Locked</div>
          )}
          {status === "unlocked" && (
            <div className="text-xs mt-1 text-slate-400 whitespace-nowrap">Not started</div>
          )}
        </div>
      </div>
    </div>
  )
}

function CurriculumArrow() {
  return (
    <div className="flex items-center justify-center w-10 h-18">
      <svg width="28" height="12" viewBox="0 0 48 12">
        <line
          x1="0"
          y1="6"
          x2="40"
          y2="6"
          stroke="rgba(186,230,253,0.55)"
          strokeWidth="1.6"
        />
        <polygon
          points="40,2 48,6 40,10"
          fill="rgba(186,230,253,0.7)"
        />
      </svg>
    </div>
  )
}
function RecommendationArrow() {
  return (
    <div className="flex flex-col items-center justify-center h-10">
      <svg width="12" height="40" viewBox="0 0 12 40">
        <line
          x1="6"
          y1="0"
          x2="6"
          y2="32"
          stroke="rgba(186,230,253,0.45)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          className="animate-pulse"
        />
        <polygon
          points="2,32 10,32 6,40"
          fill="rgba(186,230,253,0.6)"
        />
      </svg>
    </div>
  )
}

function NextNode({ index }: { index: number }) {
  console.log("NextNode", index)
  return (
    <div className="px-4 py-3 rounded-xl border border-sky-400 bg-[#13283f] shadow-[inset_0_0_40px_rgba(56,189,248,0.05),0_0_60px_rgba(56,189,248,0.08)] ">
      <div className="flex items-center gap-2 text-base text-sky-300 font-semibold">
        <span className="text-sky-400 text-lg">✦</span>
        Next Up
      </div>
      <div className="text-sm text-sky-300 leading-6 font-semibold mt-1">
        {nextlabels[index]}
      </div>
      <div className="text-sm text-emerald-400 tracking-wide">
        Recommended
      </div>
    </div>

  )
  
}

export default function ConceptFlowPreview() {

  const [index, setIndex] = useState(0)
  const railRef=useRef<HTMLDivElement | null>(null)
  const [translations, setTranslations]=useState([0, 0, 0])
  useEffect(() => {
  const update = () => {
    if (!railRef.current) return

    const children = railRef.current.children
    if (children.length < 5) return

    const origin = (children[0] as HTMLElement).offsetLeft
    setTranslations([
      0,
      (children[2] as HTMLElement).offsetLeft - origin,
      (children[4] as HTMLElement).offsetLeft - origin,
    ])
  }

  update()
  window.addEventListener("resize", update)

  return () =>
    window.removeEventListener("resize", update)
}, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % steps.length)
    }, 3200)

    return () => clearInterval(timer)
  }, [])
  return (
    <>
    <div className="relative rounded-2xl border border-sky-400/20 bg-gradient-to-b from-[#0f2135]/70 to-[#0c1b2d]/70backdrop-blur-xl shadow-[inset_0_0_40px_rgba(56,189,248,0.05),0_0_60px_rgba(56,189,248,0.08)] p-6 w-full ">
      <div className="flex flex-col items-center gap-3">
        <div className="text-center mb-2">
          <h2 className="text-3xl tracking-tight text-white mb-4">
            Your Learning :
          </h2>
          
        </div>

        {/* Top Row */}
        <div className="relative w-full" style={{clipPath: 'inset(0 -24px 0 0)'}}>
            <div className="absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-r from-transparent via-sky-400/5 to-transparent animate-[pulse_4s_linear_infinite]" />
            <div ref={railRef} className="flex items-start gap-2 transition-transform duration-500 ease-out"
            style={{transform:`translateX(-${translations[index]}px)`}}>
            <Node title="Addition" mastery={92} status={steps[index].addition} />
            <CurriculumArrow />
            <div className="flex flex-col items-center relative">
                <Node title="Multiplication" mastery={68} status={steps[index].multiplication} />
                {index===0 &&(
                    <>
                        <RecommendationArrow/>
                        <NextNode index={index}/>
                    </>
                )}
            </div>
            <CurriculumArrow/>
            <div className="flex flex-col items-center relative">
                <Node title="Division" mastery={75} status={steps[index].division} />
                {index===1 &&(
                    <>
                        <RecommendationArrow/>
                        <NextNode index={index}/>
                    </>
                )}
            </div>
            <CurriculumArrow />
            <div className="flex flex-col items-center relative">
                <Node title="Fractions" mastery={80} status={steps[index].fractions} />
                {index===2 &&(
                    <>
                        <RecommendationArrow/>
                        <NextNode index={index}/>
                    </>
                )}
            </div>
            </div>

        </div>
      </div>
      </div>
      <div style={{ width: "calc(100% + 220px)", marginLeft: "-110px" }}> <StatsPanel /> </div>
    
    </>
  )
}