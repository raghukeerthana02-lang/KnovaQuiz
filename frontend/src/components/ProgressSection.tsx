import { useEffect, useRef, useState } from 'react'

export default function ProgressSection(){
    return(
        <section className="mt-24 grid lg:grid-cols-2 gap-12 items-center">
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
            <div className="relative rounded-2xl border border-sky-400/15 bg-[#0f2135]/60 backdrop-blur-xl p-8 shadow-[0_0_60px_rgba(56,189,248,0.08)]">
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
        </section>
    )
}

function ProgressChart(){
    const svgRef = useRef<SVGSVGElement>(null)
    const [w, setW] = useState(500)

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
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
                <linearGradient id="gradientFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="transparent" />
                </linearGradient>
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

            <path d={`${path} L ${dataW} ${maxH} L 0 ${maxH} Z`} fill="url(#gradientFill)" opacity="0.25" />
            <path d={path} fill="none" stroke="url(#gradientStroke)" strokeWidth="3" />

            {points.map((p, i) => {
                const x = i * stepX
                const y = maxH - (p / 100) * maxH
                return <circle key={i} cx={x} cy={y} r="4" fill="#38bdf8" />
            })}

            {xLabels.map((label, i) => (
                <text key={i} x={16 + i * ((dataW - 24) / (xLabels.length - 1))} y={maxH + 18} textAnchor="middle" fontSize="10" fill="rgba(148,163,184,0.6)">
                    {label}
                </text>
            ))}
        </svg>
    )
}
