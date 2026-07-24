import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function CurriculumWelcome() {
    return (
        <div className="p-10">

            <div className="dashboard-card p-10 text-center">
                <div className="flex flex-nowrap items-center justify-center gap-3">
                    <BookOpen size={32} />
                    <h1 className="text-3xl font-bold">

                        Entire Curriculum

                    </h1>

                </div>

                <p className="text-slate-400 mt-4">

                    Start exploring the full Machine Learning curriculum.

                </p>

                <Link
                    to="/guide"
                    className="dashboard-button mt-8 inline-flex"
                >

                    Get Started

                </Link>

            </div>

        </div>
    );
}
