import { TrendingUp, Activity, Target } from "lucide-react"

export default function StatsPanel() {
  return (
    <div className="mt-14 w-full max-w-2xl mx-auto">
      <div className="
        relative
        flex justify-between items-center
        px-8 py-6
        rounded-2xl
        border border-white/10
        transition-all duration-300
      "
      style={{
        background: "rgba(15, 30, 50, 0.4)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        boxShadow: "0 0 30px rgba(56,189,248,0.08), inset 0 1px 0 rgba(255,255,255,0.07)"
      }}>

        {/* top glass highlight strip */}
        <div className="
          absolute top-0 left-6 right-6
          h-[1px]
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
        "/>

        {/* Overall Mastery */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-2 rounded-xl" style={{ background: "rgba(56,189,248,0.1)" }}>
            <Activity size={22} className="text-sky-400" />
          </div>
          <div>
            <div className="text-xl font-semibold tracking-wide text-white">78%</div>
            <div className="text-xs text-slate-400">Overall Mastery</div>
          </div>
        </div>

        <div className="h-8 w-px bg-white/10 mx-4 relative z-10" />

        {/* Concepts Mastered */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-2 rounded-xl" style={{ background: "rgba(129,140,248,0.1)" }}>
            <Target size={22} className="text-indigo-400" />
          </div>
          <div>
            <div className="text-xl font-semibold tracking-wide text-white">12</div>
            <div className="text-xs text-slate-400">Concepts Mastered</div>
          </div>
        </div>

        <div className="h-8 w-px bg-white/10 mx-4 relative z-10" />

        {/* Day Streak */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-2 rounded-xl" style={{ background: "rgba(52,211,153,0.1)" }}>
            <TrendingUp size={22} className="text-emerald-400" />
          </div>
          <div>
            <div className="text-xl font-semibold tracking-wide text-white">24</div>
            <div className="text-xs text-slate-400">Day Streak</div>
          </div>
        </div>

      </div>
    </div>
  )
}