import { useState } from "react";
import { ArrowRight } from "lucide-react";

const options = [
  "I guessed",
  "Somewhat confident",
  "Very confident",
];

export default function ConfidenceCard() {
  const [selected, setSelected] = useState("");

  return (
    <div className="dashboard-card p-8 mt-8">

      <h2 className="text-2xl font-semibold mb-2">
        Confidence Check
      </h2>

      <p className="text-slate-400 mb-8">
        How confident were you before submitting your answer?
      </p>

      <div className="space-y-4 mb-8">

        {options.map((option) => (

          <button
            key={option}
            onClick={() => setSelected(option)}
            className={`
              w-full
              text-left
              p-4
              rounded-xl
              transition

              ${
                selected === option
                  ? "section-active"
                  : "dashboard-card hover:border-cyan-400"
              }
            `}
          >
            {option}
          </button>

        ))}

      </div>

      <button
        disabled={!selected}
        className="btn-ocean px-6 py-3 flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Continue
        <ArrowRight size={18} />
      </button>

    </div>
  );
}