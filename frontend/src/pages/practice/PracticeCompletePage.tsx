import CompleteActions from "../../components/practiceComplete/CompleteActions";
import CompleteHero from "../../components/practiceComplete/CompleteHero";
import SessionInsights from "../../components/practiceComplete/SessionInsights";
import SessionStats from "../../components/practiceComplete/SessionStats";
import TopicsReviewed from "../../components/practiceComplete/TopicsReviewed";
// import SessionStats from "./SessionStats";
// import TopicsReviewed from "./TopicsReviewed";
// import SessionInsights from "./SessionInsights";
// import CompleteActions from "./CompleteActions";

export default function PracticeCompletePage() {

    return (

        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-8">

            <CompleteHero/>
            <SessionStats/>
           

            <div className="grid lg:grid-cols-2 gap-6">
                <SessionInsights/>
                <TopicsReviewed/>                
            </div>
            <CompleteActions/>
    

        </div>

    )

}