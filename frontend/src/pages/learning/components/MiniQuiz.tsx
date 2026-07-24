import { useState } from "react";
import OptionCard from "../../../components/quiz/components/OptionCard";
import ExplanationCard from "../../../components/quiz/components/ExplanationCard";

const question = {
    question: "What does Linear Regression fit to the data?",
    options: ["A straight line", "A decision tree", "A cluster of points", "A neural network"],
    answer: 0,
    explanation:
        "Linear Regression fits the best possible straight line that models the relationship between input and output.",
};

export default function MiniQuiz() {
    const [selected, setSelected] = useState<number | null>(null);
    const [submitted, setSubmitted] = useState(false);

    return (
        <div className="dashboard-card p-8 space-y-6">
            <h2 className="text-2xl font-semibold">Quick Check</h2>

            <p className="text-slate-300">{question.question}</p>

            <div className="grid gap-3">
                {question.options.map((option, index) => (
                    <OptionCard
                        key={option}
                        index={index + 1}
                        text={option}
                        selected={selected === index}
                        disabled={submitted}
                        correct={submitted && index === question.answer}
                        wrong={submitted && selected === index && index !== question.answer}
                        onClick={() => {
                            setSelected(index);
                            setSubmitted(true);
                        }}
                    />
                ))}
            </div>

            {submitted && <ExplanationCard explanation={question.explanation} />}
        </div>
    );
}
