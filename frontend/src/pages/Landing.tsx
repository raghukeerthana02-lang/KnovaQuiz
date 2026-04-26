import ConceptFlowPreview from "../components/ConceptFlowPreview"
import {Play} from "lucide-react"
export default function landing(){
  return(
    <div className="pt-10 pl-16 pr-6 md:pl-24 md:pr-12">
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start w-full">
        {/* Left panel */}
        <div>
          <p  className="text-oceanGreen tracking-widest text-sm mb-4">
              ADAPTIVE LEARNING ENGINE
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              Learning that<br />
              adapts to<br />
              how{" "}
              <span className="bg-linear-to-r from-oceanBlue to-oceanGreen bg-clip-text text-transparent">
                you think.
              </span>
          </h1>
          <p className="mt-6 text-slate-400 max-w-lg text-lg">
              KnovaQuiz detects misconceptions, tracks confidence signals,
              and guides you through the exact concepts you need next.
          </p>
          {/*BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-oceanBlue to-oceanGreen font-semibold transition hover:scale-[1.05]">
              Start Learning →
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-sky-400/20 text-slate-300 hover:border-sky-400/50 hover:text-white transition">
              <span className="w-6 h-6 rounded-full border-[1.5px] border-sky-400/60 flex items-center justify-center">
                <Play
                  size={10}
                  strokeWidth={3}
                  className="text-sky-400 drop-shadow-[0_0_4px_rgba(56,189,248,0.6)]"
                />
              </span>
              See How It works
            </button>
          </div>
          
        </div>
        {/* RIGHT PANEL (placeholder console diagram)*/}
        <div className="flex justify-center md:16 md:mt-0">
          <div className="relative p-10 bg-gradient-to-b from-transparent via-slate-900/20 to-transparent rounded-2xl">
            <ConceptFlowPreview/>
          </div>
        </div>
      </div>
    </div>
  )
}