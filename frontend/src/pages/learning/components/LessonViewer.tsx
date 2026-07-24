import MiniQuiz from "./MiniQuiz";

export default function LessonViewer() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">

            <div className="dashboard-card p-8">

                <h2 className="text-2xl font-semibold mb-4">
                    Introduction
                </h2>

                <p className="text-slate-300 leading-8">
                    Linear Regression is one of the simplest supervised
                    learning algorithms. It learns the relationship between
                    input variables and a continuous output by fitting the
                    best possible straight line.
                </p>

            </div>

            <div className="dashboard-card p-8">

                <div className="aspect-video rounded-xl bg-slate-800 flex items-center justify-center">

                    Image Placeholder

                </div>

            </div>

            <div className="dashboard-card p-8">

                <pre className="text-cyan-300 overflow-auto">
{`y = m*x + c`}
                </pre>

            </div>

            <MiniQuiz />

        </div>
    );
}