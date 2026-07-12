import { useState } from "react";
import OptionCard from "./OptionCard";
import ExplanationCard from "./ExplanationCard";

const question = {
    question: "Which of the following properties is always true for an orthogonal matrix?",
    options: [
        "Its determinant is always zero.",
        "Its inverse equals its transpose.",
        "It is always symmetric.",
        "All eigenvalues are zero."
    ],
    answer: 1,
    explanation:
"Orthogonal matrices satisfy AᵀA = I, which means A⁻¹ = Aᵀ. Therefore the inverse of an orthogonal matrix is equal to its transpose."
};


export default function QuizQuestion() {
    const [selected, setSelected] = useState<number | null>(null);
    const [visible, setVisible] = useState(true);

    const answered = selected !== null;
    const handleNext = () => {

    setVisible(false);

    setTimeout(() => {

        setSelected(null);

        // loadNextQuestion()

        setVisible(true);

    }, 180);

};

    return (
        <div
    className={`
        flex flex-col items-center justify-center
        flex-1
        min-h-[40vh]
        w-full
        transition-all duration-200

        ${
            visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2"
        }
    `}
>

            <div className="relative flex flex-col items-center gap-6 w-full">

                {/* Question */}

                <p className="text-center text-lg font-semibold leading-snug max-w-xl mx-auto">
                    {question.question}
                </p>

                {/* Options */}

                <div className="grid grid-cols-2 gap-3 max-w-2xl mx-auto w-full">

                    {question.options.map((text, i) => {

                        const isSelected = selected === i;
                        const isCorrect = answered && i === question.answer;
                        const isWrong =
                            answered &&
                            isSelected &&
                            i !== question.answer;

                        return (
                            <OptionCard
                                key={i}
                                index={i + 1}
                                text={text}
                                selected={isSelected}
                                disabled={answered}
                                correct={isCorrect}
                                wrong={isWrong}
                                onClick={() => setSelected(i)}
                            />
                        );
                    })}

                </div>

                {/* Below-the-fold content: absolutely positioned relative to
                    the question/options block so it grows downward right
                    below the options instead of shifting them upward */}

                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 w-full max-w-2xl flex flex-col items-stretch gap-4">

                    {/* Explanation */}

                    {answered && selected !== question.answer && (

                        <ExplanationCard
                            explanation={question.explanation}
                        />

                    )}

                    {answered && (
                        <div className={`w-full flex justify-end ${selected === question.answer ? "mt-4" : ""}`}>
                            <button
                                onClick={handleNext}
                                className="rounded-xl bg-blue-600 text-slate-100 font-medium px-8 py-3 hover:brightness-110 transition-all"
                            >
                                Next →
                            </button>
                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}