import CurriculumSidebar from "./components/CurriculumSidebar";
import LearningHeader from "./components/LearningHeader";
import LessonViewer from "./components/LessonViewer";

export default function LearningPage() {
    return (
        <div className="h-full flex">

            {/* Curriculum */}

            <CurriculumSidebar />

            {/* Lesson Area */}

            <div className="flex-1 flex flex-col">

                <LearningHeader />

                <div className="flex-1 overflow-y-auto p-8">

                    <LessonViewer />

                </div>

            </div>

        </div>
    );
}