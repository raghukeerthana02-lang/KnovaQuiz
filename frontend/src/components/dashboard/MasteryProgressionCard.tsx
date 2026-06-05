import { useEffect, useRef, useState, useCallback } from "react"
import { ChevronDown } from "lucide-react"

const rangeOptions = [
  { value: "allTime", label: "All Time" },
  { value: "last30Days", label: "Last 30 Days" },
  { value: "lastWeek", label: "Last 7 days" },

]

function RangeDropdown({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const selected = rangeOptions.find(o => o.value === value)
  

  const close = useCallback((e: MouseEvent) => {
    if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
  }, [])

  useEffect(() => {
    document.addEventListener("mousedown", close)
    return () => document.removeEventListener("mousedown", close)
    console.log("hisdjhdjfofd")
  }, [close])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 rounded-xl px-4 py-2 text-base text-slate-200 outline-none cursor-pointer transition-all duration-200 whitespace-nowrap"
        style={{
          background: "linear-gradient(135deg, rgba(14, 42, 71, 0.6), rgba(2, 6, 23, 0.7))",
          border: "1px solid rgba(56, 189, 248, 0.15)",
          boxShadow: "0 0 0 1px rgba(56,189,248,0.06), inset 0 1px 0 rgba(56,189,248,0.08)",
        }}
      >
        {selected?.label}
        <ChevronDown
          size={15}
          className="text-slate-200 transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 rounded-xl overflow-hidden z-50 w-auto"
          style={{
            background: "linear-gradient(135deg, rgba(14, 42, 71, 0.95), rgba(2, 6, 23, 0.97))",
            border: "1px solid rgba(56, 189, 248, 0.2)",
            boxShadow: "0 0 0 1px rgba(56,189,248,0.06), 0 8px 32px rgba(2,6,23,0.8), inset 0 1px 0 rgba(56,189,248,0.1)",
            backdropFilter: "blur(16px)",
          }}
        >
          {rangeOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false) }}
              className="group relative w-full text-left px-4 py-2.5 text-base transition-all duration-150 whitespace-nowrap"
              style={{ color: opt.value === value ? "#38BDF8" : "#cbd5e1" }}
            >
              <span
                className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full transition-all duration-150 opacity-0 group-hover:opacity-100"
                style={{ backgroundColor: "#38BDF8" }}
              />
              <span className="relative transition-all duration-150 group-hover:text-white group-hover:pl-1">
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

type TooltipData = {
  x: number
  y: number
  week: number
  mastery: number
}

export default function MasteryProgressionCard() {
  const svgRef = useRef<SVGSVGElement>(null)

  const [w, setW] = useState(500)

  const [tooltip, setTooltip] =
    useState<TooltipData | null>(null)

  const [range, setRange] =
    useState("allTime")

  const datasets = {
    allTime: [28, 33, 38, 44, 50, 55, 59, 62],
    last30Days: [44, 47, 50, 54, 58, 62],
    lastWeek: [54, 55, 55, 57, 58, 60, 62],
  }

  const xLabelMap = {
    allTime: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
    last30Days: ["1-5", "6-10", "11-15", "16-20", "21-25", "26-30"],
    lastWeek: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  }

  const points = datasets[range as keyof typeof datasets]
  const xLabels = xLabelMap[range as keyof typeof xLabelMap]

  useEffect(() => {
    const el = svgRef.current

    if (!el) return

    const ro = new ResizeObserver(() => {
      setW(el.clientWidth)
    })

    ro.observe(el)

    setW(el.clientWidth)

    return () => ro.disconnect()
  }, [])

  const padL = 55
  const padR = 20
  const padT = 20
  const padB = 35

  const maxH = 180

  const dataW = w - padL - padR

  const startPad = 12
  const stepX =
    (dataW - startPad) / (points.length - 1)

  const path = points
    .map((p, i) => {
      const x = startPad + i * stepX

      const y =
        maxH - (p / 100) * maxH

      return `${i === 0 ? "M" : "L"} ${x} ${y}`
    })
    .join(" ")

  return (
    <div className="dashboard-card p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-3xl font-bold mt-5 ml-4">
            Mastery Progression
          </h3>

          <p className="text-slate-400 text-l mt-3 ml-4">
            Overall mastery growth over time
          </p>
        </div>

        <div className="mt-5 mr-4">
          <RangeDropdown value={range} onChange={setRange} />
        </div>
      </div>

      <svg
        ref={svgRef}
        viewBox={`${-padL} ${-padT} ${w} ${
          maxH + padT + padB
        }`}
        className="w-full h-72"
      >
        <defs>
          <linearGradient
            id="gradientStroke"
            x1="0"
            x2="1"
            y1="0"
            y2="0"
          >
            <stop
              offset="0%"
              stopColor="#1D4ED8"
            />

            <stop
              offset="50%"
              stopColor="#38BDF8"
            />

            <stop
              offset="100%"
              stopColor="#059669"
            />
          </linearGradient>

          <linearGradient
            id="gradientFillColor"
            x1="0"
            x2="1"
            y1="0"
            y2="0"
          >
            <stop
              offset="0%"
              stopColor="#1D4ED8"
            />

            <stop
              offset="50%"
              stopColor="#38BDF8"
            />

            <stop
              offset="100%"
              stopColor="#059669"
            />
          </linearGradient>

          <linearGradient
            id="gradientFillFade"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="0"
            y2={maxH}
          >
            <stop
              offset="0%"
              stopColor="white"
            />

            <stop
              offset="100%"
              stopColor="white"
              stopOpacity="0"
            />
          </linearGradient>

          <mask id="fillMask">
            <rect
              x={startPad}
              y={0}
              width={dataW - startPad}
              height={maxH}
              fill="url(#gradientFillFade)"
            />
          </mask>
        </defs>

        {[0, 25, 50, 75, 100].map(
          (line) => {
            const y =
              maxH -
              (line / 100) * maxH

            return (
              <g key={line}>
                <line
                  x1="0"
                  x2={dataW}
                  y1={y}
                  y2={y}
                  stroke="rgba(148,163,184,0.1)"
                  strokeDasharray="4 6"
                />

                <text
                  x="-8"
                  y={y + 4}
                  textAnchor="end"
                  fontSize="11"
                  fill="rgba(148,163,184,0.6)"
                >
                  {line}%
                </text>
              </g>
            )
          }
        )}

        <line
          x1="0"
          x2={dataW}
          y1={maxH}
          y2={maxH}
          stroke="rgba(148,163,184,0.2)"
        />

        <path
          d={`${path} L ${startPad + (points.length - 1) * stepX} ${maxH} L ${startPad} ${maxH} Z`}
          fill="url(#gradientFillColor)"
          mask="url(#fillMask)"
          opacity="0.22"
        />

        <path
          d={path}
          fill="none"
          stroke="url(#gradientStroke)"
          strokeWidth="4"
        />

        {points.map((p, i) => {
          const x = startPad + i * stepX

          const y =
            maxH -
            (p / 100) * maxH

          const t =
            i / (points.length - 1)

          const start = [29, 78, 216]
          const end = [5, 150, 105]

          const color = `rgb(
            ${Math.round(
              start[0] +
                t *
                  (end[0] - start[0])
            )},
            ${Math.round(
              start[1] +
                t *
                  (end[1] - start[1])
            )},
            ${Math.round(
              start[2] +
                t *
                  (end[2] - start[2])
            )}
          )`

          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="16"
                fill="transparent"
                style={{
                  cursor: "pointer",
                }}
                onMouseEnter={() =>
                  setTooltip({
                    x,
                    y,
                    week: i + 1,
                    mastery: p,
                  })
                }
                onMouseLeave={() =>
                  setTooltip(null)
                }
              />

              <circle
                cx={x}
                cy={y}
                r="5"
                fill={color}
                style={{
                  filter:
                    "drop-shadow(0 0 8px rgba(56,189,248,0.6))",
                  pointerEvents:
                    "none",
                }}
              />
            </g>
          )
        })}

        {tooltip && (() => {
          const tx = Math.min(tooltip.x, dataW - 44)
          return (
            <g style={{ pointerEvents: "none" }}>
              <rect
                x={tx - 44}
                y={tooltip.y - 52}
                width={88}
                height={38}
                rx="6"
                fill="#071a2d"
                stroke="rgba(56,189,248,0.25)"
              />
              <text
                x={tx}
                y={tooltip.y - 38}
                textAnchor="middle"
                fontSize="10"
                fill="rgba(148,163,184,0.8)"
              >
                Week {tooltip.week}
              </text>
              <text
                x={tx}
                y={tooltip.y - 22}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="white"
              >
                {tooltip.mastery}% mastery
              </text>
            </g>
          )
        })()}

        {xLabels.map((label, i) => (
          <text
            key={i}
            x={startPad + i * stepX}
            y={maxH + 22}
            textAnchor="middle"
            fontSize="11"
            fill="rgba(148,163,184,0.6)"
          >
            {label}
          </text>
        ))}
      </svg>
    </div>
  )
}