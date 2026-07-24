import LessonViewer from "./components/LessonViewer";
import LearningNavigator from "./components/LearningNavigator";

import { curriculum } from "./data/curriculum";
import { roadmap } from "./data/roadmap";
import { review } from "./data/review";

type Props = {

    mode: "curriculum" | "roadmap" | "review";

};

export default function LearningWorkspace({

    mode,

}: Props) {

    const title =

        mode === "curriculum"

            ? "Entire Curriculum"

            : mode === "roadmap"

            ? "My Roadmap"

            : "Practice Review";

    const topics =

        mode === "curriculum"

            ? curriculum

            : mode === "roadmap"

            ? roadmap

            : review;

    return (

        <div className="flex h-full">

            <div className="flex-1 overflow-y-auto">

                <LessonViewer />

            </div>

            <LearningNavigator

                title={title}

                topics={topics}

            />

        </div>

    );

}