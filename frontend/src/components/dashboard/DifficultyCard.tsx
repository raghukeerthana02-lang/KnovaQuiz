type DifficultyRowProps = {
  label: string
  value: number
  color: string
}

function DifficultyRow({
  label,
  value,
  color,
}: DifficultyRowProps) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span style={{ color }}>
          {value}%
        </span>
      </div>

      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${value}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  )
}

export default function DifficultyCard() {
  return (
    <div className="dashboard-card p-6 h-full">
      <h3 className="text-lg font-semibold mb-5">
        Question Difficulty
      </h3>

      <div className="space-y-4">
        <DifficultyRow
          label="Easy"
          value={92}
          color="#10B981"
        />

        <DifficultyRow
          label="Medium"
          value={74}
          color="#38BDF8"
        />

        <DifficultyRow
          label="Hard"
          value={51}
          color="#F59E0B"
        />
      </div>

      <div className="mt-6 rounded-xl bg-cyan-500/5 border border-cyan-500/20 p-4">
        <p className="text-xs uppercase text-cyan-300 mb-1">
          Readiness Insight
        </p>

        <p className="text-sm text-slate-300">
          Medium → Hard transition
        </p>

        <p className="text-cyan-300 font-semibold mt-1">
          78% Ready
        </p>
      </div>
    </div>
  )
}