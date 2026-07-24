import ReviewEmptyState from "./learning/empty-states/ReviewEmptyState";
import LearningWorkspace from "./learning/LearningWorkspace";

export default function ReviewPage() {

    const hasPracticeHistory = true;

    if (!hasPracticeHistory)
        return <ReviewEmptyState />;

    return <LearningWorkspace mode="review" />;
}