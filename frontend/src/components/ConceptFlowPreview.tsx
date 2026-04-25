import StatsPanel from "../components/StatsPanel"

type NodeProps = {
  title: string
  mastery?: number
  status?: "complete" | "current" | "unlocked" | "locked"
}

function Node({ title, mastery, status }: NodeProps) {
  let border = "border-slate-700"
  let text = "text-slate-300"

  if (status === "complete") {
    border = "border-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.35)]"
    text = "text-emerald-300"
  }
  if (status === "current") {
    border = "border-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.45)]"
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
    <div className={`px-6 py-4 rounded-xl border ${border} bg-[#13283f] ${status !== "locked" ? "transition hover:scale-[1.03]" : ""}`}>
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
            <span className="text-sky-300/70 text-2xl">🔓</span>
          )}

          {status === "locked" && (
            <span className="text-slate-500 text-2xl">🔒</span>
          )}

        </div>

        <div>
          <div className={`font-semibold ${text}`}>{title}</div>
          {mastery !== undefined && (
            <div className="text-xs mt-1 text-slate-400">Mastery: {mastery}%</div>
          )}
          {status === "locked" && (
            <div className="text-xs mt-1 text-slate-400">Locked</div>
          )}
          {status === "unlocked" && (
            <div className="text-xs mt-1 text-slate-400">Not started</div>
          )}
        </div>
      </div>
    </div>
  )
}

function HorizontalDashedArrow() {
  return (
    <div className="flex items-center mx-2">
      <svg width="48" height="12" viewBox="0 0 48 12">
        <line
          x1="0" y1="6" x2="40" y2="6"
          stroke="rgba(186,230,253,0.4)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <polygon
          points="40,2 48,6 40,10"
          fill="rgba(186,230,253,0.5)"
        />
      </svg>
    </div>
  )
}

function VerticalArrow() {
  return (
    <div className="flex flex-col items-center my-1">
      <svg width="12" height="40" viewBox="0 0 12 40">
        <line
          x1="6" y1="0" x2="6" y2="32"
          stroke="rgba(186,230,253,0.4)"
          strokeWidth="1.5"
        />
        <polygon
          points="2,32 10,32 6,40"
          fill="rgba(186,230,253,0.5)"
        />
      </svg>
    </div>
  )
}

function NextNode() {
  return (
    <div className="px-6 py-4 rounded-xl border border-sky-400 bg-[#13283f] shadow-[0_0_16px_rgba(56,189,248,0.25)] transition hover:scale-[1.03]">
      <div className="flex items-center gap-2 text-base text-sky-300 font-semibold">
        <span className="text-sky-400 text-lg">✦</span>
        Next Up
      </div>
      <div className="text-sm text-sky-300 leading-6 font-semibold mt-1">
        Medium Practice
      </div>
      <div className="text-sm text-emerald-400 tracking-wide">
        Recommended
      </div>
    </div>
  )
}

export default function ConceptFlowPreview() {
  return (
    <>
      <div className="flex flex-col items-center gap-2">

        {/* Top Row */}
        <div className="flex items-center">
          <Node title="Addition" mastery={92} status="complete" />
          <HorizontalDashedArrow />
          <Node title="Multiplication" mastery={68} status="current" />
        </div>

        <VerticalArrow />
        <NextNode />
        <VerticalArrow />
        <Node title="Division" status="unlocked" />
        <VerticalArrow />
        <Node title="Fractions" status="locked" />

      </div>
      <StatsPanel />
    </>
  )
}