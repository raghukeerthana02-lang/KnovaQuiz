import { useState } from "react";

import QuizHeader from "./components/QuizHeader";
import QuizQuestion from "./components/QuizQuestion";
import questions from "./components/QuizQuestions";

export default function QuizPage() {

    const [currentIndex, setCurrentIndex] = useState(0);

    return (
        <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col gap-8">

            <QuizHeader
                mode="Practice Arena"
                topic="Linear Algebra"
                current={currentIndex + 1}
                total={questions.length}
            />

            <QuizQuestion
                question={questions[currentIndex]}
                onNext={() =>
                    setCurrentIndex(i => (i + 1) % questions.length)
                }
            />

        </div>
    );
}