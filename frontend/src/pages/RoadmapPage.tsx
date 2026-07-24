import RoadmapEmptyState from "./learning/empty-states/RoadmapEmptyState";
import LearningWorkspace from "./learning/LearningWorkspace";

export default function RoadmapPage() {

    const roadmapExists = true;

    if (!roadmapExists)
        return <RoadmapEmptyState />;

    return <LearningWorkspace mode="roadmap" />;
}