import QuizHeader from "./components/QuizHeader";
import QuizQuestion from "./components/QuizQuestion";

export default function QuizPage() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col gap-6">
            <QuizHeader
                mode="Practice Arena"
                topic="Linear Algebra"
                current={7}
                total={25}
            />
            <QuizQuestion />
        </div>
    );
}
