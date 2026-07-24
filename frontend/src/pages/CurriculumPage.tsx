import CurriculumWelcome from "./learning/empty-states/CurriculumWelcome";
import LearningWorkspace from "./learning/LearningWorkspace";

export default function CurriculumPage() {

    const firstVisit = false;

    if (firstVisit)
        return <CurriculumWelcome />;

    return <LearningWorkspace mode="curriculum" />;
}