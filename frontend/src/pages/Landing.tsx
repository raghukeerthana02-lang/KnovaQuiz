export default function landing(){
  return(
    <div className="min-h-[85vh] flex items-center px-6 md:px-12">
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center max-w-7xl mx-auto w-full">
        {/* Left panel */}
        <div>
          <p  className="text-oceanGreen tracking-widest text-sm mb-4">
              ADAPTIVE LEARNING ENGINE
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              Learning that adapts to{" "}
              <span className="text-oceanGlow">
                how you think
              </span>
          </h1>
          <p className="mt-6 text-slate-400 max-w-lg text-lg">
              KnovaQuiz detects misconceptions, tracks confidence signals,
              and guides you through the exact concepts you need next.
          </p>
          {/*BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-oceanBlue to-oceanGreen font-semibold">
              Start Learning →
            </button>
            <button className="px-6 py-3 rounded-xl border border-slate-700 hover:slate-500 transition">
              See How It works
            </button>
          </div>
          {/*SIGNAL STRIP */}
          <div className="flex flex-wrap gap-8 mt-12 text-sm text-slate-400">
            <div>
              <div className="text-oceanGlow text-xl font-semibold">
                78%
              </div>
              Overall Mastery
            </div>
            <div>
              <div className="text-oceanGlow text-xl font-semibold">
                12
              </div>
              Concepts Stabilised
            </div>
            <div>
              <div className="text-oceanGlow text-xl font-semibold">
                24
              </div>
              Day streak
            </div>
          </div>
        </div>
        {/* RIGHT PANEL (placeholder console diagram)*/}
        <div className="hidden md:flex justify-center">
          <div className="bg-oceanNavy border border-slate-800 rounded-2xl p-10 text-slate-400 shadow-lg">
            Concept Navigation
            <br />
            Visualization
            <br />
            (Coming next)
          </div>
        </div>
      </div>
    </div>
  )
}