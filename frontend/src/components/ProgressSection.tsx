import { useEffect, useRef, useState } from 'react'

export default function ProgressSection(){
    return(
        <section className="mt-24">
            <div className="rounded-2xl border border-sky-400/15 transition-all duration-500 hover:border-sky-400/25 hover:shadow-[0_0_90px_rgba(56,189,248,0.08)] backdrop-blur-xl shadow-[0_0_70px_rgba(56,189,248,0.06)] px-10 py-12">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-400/5 via-transparent to-emerald-400/5" />
            {/*left side*/}
            <div>
                <p className="text-xs tracking-widest text-emerald-400 uppercase mb-4">
                Track real growth
                </p>
                <h2 className="text-4xl font-semibold text-white leading-tight">
                See your{" "}

                <span className="bg-linear-to-r from-oceanBlue to-oceanGreen bg-clip-text text-transparent text-4xl">
                  improvement
                </span>
                </h2>
                <h2 className="text-4xl font-semibold text-white leading-tight mb-6" >
                over time.
                </h2>
                <p className="text-slate-400 mb-6 max-w-md">
                    Our learning engine visualizes your mastery progress so you stay motivated and informed
                    as your understanding improves.
                </p>
                <div className="space-y-3 text-slate-300">
                    <div className="flex items-center gap-3">
                        <span className="text-emerald-400 text-sm">●</span>
                            Watch mastery grow step by step
                        </div>
                    <div className="flex items-center gap-3">
                        <span className="text-emerald-400 text-sm">●</span>
                            Track your learning momentum
                        </div>
                    <div className="flex items-center gap-3">
                        <span className="text-emerald-400 text-sm">●</span>
                            See progress as it happens
                        </div>
                </div>
            </div>
            {/*Right side*/}
            <div className="relative rounded-2xl border border-sky-400/15 bg-[#071a2d] p-8 shadow-[0_0_60px_rgba(56,189,248,0.08)]">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <p className="text-white font-medium mb-2 mt-3">
                            Mastery Progress
                        </p>
                        <p className="text-sm text-slate-400">
                            Overall Mastery over time
                        </p>
                    </div>

                </div>
                <ProgressChart/>
            </div>
            </div>
            </div>
        </section>
    )
}

type TooltipData = { x: number; y: number; week: number; mastery: number }

function ProgressChart(){
    const svgRef = useRef<SVGSVGElement>(null)
    const [w, setW] = useState(500)
    const [tooltip, setTooltip] = useState<TooltipData | null>(null)

    useEffect(() => {
        const el = svgRef.current
        if (!el) return
        const ro = new ResizeObserver(() => setW(el.clientWidth))
        ro.observe(el)
        setW(el.clientWidth)
        return () => ro.disconnect()
    }, [])

    const points = [8, 15, 20, 32, 38, 42, 48, 55, 63, 68, 72, 85]
    const xLabels = ["W1","W2","W3","W4","W5"]
    const padL = 40, padR = 10, padT = 20, padB = 35
    const maxH = 160
    const dataW = w - padL - padR
    const stepX = dataW / (points.length - 1)

    const path = points.map((p, i) => {
        const x = i * stepX
        const y = maxH - (p / 100) * maxH
        return `${i === 0 ? "M" : "L"} ${x} ${y}`
    }).join(" ")

    return(
        <svg
            ref={svgRef}
            viewBox={`${-padL} ${-padT} ${w} ${maxH + padT + padB}`}
            className="w-full h-60"
        >
            <defs>
                <linearGradient id="gradientStroke" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#1D4ED8" />
                    <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <linearGradient id="gradientFillColor" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#1D4ED8" />
                    <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <linearGradient id="gradientFillFade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={maxH}>
                    <stop offset="0%" stopColor="white" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id="fillMask">
                    <rect x={0} y={0} width={dataW} height={maxH} fill="url(#gradientFillFade)" />
                </mask>
            </defs>

            {[0, 25, 50, 75, 100].map((line) => {
                const y = maxH - (line / 100) * maxH
                return (
                    <g key={line}>
                        <line x1="0" x2={dataW} y1={y} y2={y} stroke="rgba(148,163,184,0.1)" strokeDasharray="4 6" />
                        <text x="-8" y={y + 4} textAnchor="end" fontSize="11" fill="rgba(148,163,184,0.6)">
                            {line}%
                        </text>
                    </g>
                )
            })}

            <line x1="0" x2={dataW} y1={maxH} y2={maxH} stroke="rgba(148,163,184,0.2)" />

            <path d={`${path} L ${dataW} ${maxH} L 0 ${maxH} Z`} fill="url(#gradientFillColor)" mask="url(#fillMask)" opacity="0.35" />
            <path d={path} fill="none" stroke="url(#gradientStroke)" strokeWidth="3" />

            {points.map((p, i) => {
                const x = i * stepX
                const y = maxH - (p / 100) * maxH
                const t = i / (points.length - 1)
                const s = ["1D", "4E", "D8"].map(h => parseInt(h, 16))
                const e = ["05", "96", "69"].map(h => parseInt(h, 16))
                const color = `rgb(${Math.round(s[0] + t * (e[0] - s[0]))},${Math.round(s[1] + t * (e[1] - s[1]))},${Math.round(s[2] + t * (e[2] - s[2]))})`
                const labelSpacingX = (dataW - 24) / (xLabels.length - 1)
                let weekNum = 1
                for (let li = 1; li < xLabels.length; li++) {
                    if (x >= 16 + li * labelSpacingX) weekNum = li + 1
                }
                return (
                    <g key={i}>
                        <circle cx={x} cy={y} r="14" fill="transparent" style={{ cursor: "pointer" }}
                            onMouseEnter={() => setTooltip({ x, y, week: weekNum, mastery: p })}
                            onMouseLeave={() => setTooltip(null)}
                        />
                        <circle cx={x} cy={y} r="5" fill={color} style={{ filter: "drop-shadow(0 0 5px rgba(29,78,216,0.7))", pointerEvents: "none" }} />
                    </g>
                )
            })}

            {tooltip && (() => {
                const tipW = 88
                const tipH = 38
                const tipX = Math.max(-padL + tipW / 2, Math.min(dataW - tipW / 2, tooltip.x))
                const tipY = tooltip.y - 52
                return (
                    <g style={{ pointerEvents: "none" }}>
                        <rect x={tipX - tipW / 2} y={tipY} width={tipW} height={tipH} rx="5"
                            fill="#071a2d" stroke="rgba(56,189,248,0.25)" strokeWidth="1" />
                        <text x={tipX} y={tipY + 13} textAnchor="middle" fontSize="9.5" fill="rgba(148,163,184,0.8)">
                            Week {tooltip.week}
                        </text>
                        <text x={tipX} y={tipY + 28} textAnchor="middle" fontSize="12" fontWeight="600" fill="white">
                            {tooltip.mastery}% mastery
                        </text>
                    </g>
                )
            })()}

            {xLabels.map((label, i) => (
                <text key={i} x={16 + i * ((dataW - 24) / (xLabels.length - 1))} y={maxH + 18} textAnchor="middle" fontSize="10" fill="rgba(148,163,184,0.6)">
                    {label}
                </text>
            ))}
        </svg>
    )
}
