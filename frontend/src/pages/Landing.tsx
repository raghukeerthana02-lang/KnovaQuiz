import ConceptFlowPreview from "../components/ConceptFlowPreview"
import {Play, ShieldCheck } from "lucide-react"
import FeatureSection from "../components/FeatureSection"
import ProgressSection from "../components/ProgressSection"
import Footer from "../components/Footer"


export default function landing(){
  return(
    <div className="min-h-screen bg-[#020617]">
      <div className="pt-10 px-6 md:px-16 lg:px-24 2xl:pl-50">
        {/* Hero */}
        
        <div className="overflow-x-hidden relative">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-start w-full">
            {/* Left panel */}
            <div>
              <p className="text-oceanGreen tracking-widest text-sm mb-4">
                ADAPTIVE LEARNING ENGINE
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-[52px] font-bold leading-tight">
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
                <button className="px-6 py-3 rounded-xl bg-linear-to-r from-oceanBlue to-oceanGreen font-semibold transition hover:scale-[1.05]">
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
              <div className="flex items-center gap-2 mt-6 text-slate-400 text-lg">
                <ShieldCheck size={20}/>
                <p>Think. Learn. Evolve.</p>
              </div>
            </div>
            {/* Right panel */}
            <div className="flex justify-start">
              <div className="relative p-10">
                <div className="w-full max-w-115 scale-[0.95] origin-top-left">
                  <ConceptFlowPreview/>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Sections */}
        <FeatureSection/>
        <ProgressSection/>
        <Footer/>
      </div>
    </div>
  )
}