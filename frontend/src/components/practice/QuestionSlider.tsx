interface QuestionSliderProps {
  value: number;
  onChange: (value: number) => void;
}

const values = [10, 20, 30, 40, 50];

export default function QuestionSlider({
  value,
  onChange,
}: QuestionSliderProps) {
  return (
    <div className="w-full py-6">

      <div className="relative h-10">

        {/* Track */}

        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-5 rounded-full bg-slate-700">

          <div
            className="h-full rounded-full bg-linear-to-r from-oceanBlue to-oceanGreen transition-all duration-300"
            style={{
              width: `${Math.max(0, values.indexOf(value) / (values.length - 1)) * 100}%`,
            }}
          />

        </div>

        {/* Stops */}

        <div className="absolute inset-0 flex justify-between items-center">

          {values.map((number, idx) => {
            const selectedIdx = values.indexOf(value);
            const isPassed = idx < selectedIdx;
            const isSelected = value === number;

            return (
              <button
                key={number}
                onClick={() => onChange(number)}
                className="relative flex items-center justify-center h-full"
              >

                {/* Bubble — only on selected */}

                {isSelected && (
                  <div className="absolute -top-10 bg-cyan-400 text-slate-900 font-bold px-3 py-1 rounded-xl text-sm shadow-lg">
                    {number}
                  </div>
                )}

                {/* Dot — fills track height */}

                <div
                  className={`w-5 h-5 rounded-full border-2 border-slate-900 z-10 transition-all duration-200
                    ${isSelected
                      ? "bg-white shadow-[0_0_16px_rgba(5,150,105,.7)]"
                      : isPassed
                      ? "bg-linear-to-r bg-white"
                      : "bg-slate-600 hover:bg-slate-400"
                    }`}
                />

                <span className="absolute top-full mt-2 text-lg text-slate-300">
                  {number}
                </span>

              </button>
            );
          })}

        </div>

      </div>

    </div>
  );
}
