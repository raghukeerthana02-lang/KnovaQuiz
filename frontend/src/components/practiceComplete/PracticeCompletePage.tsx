import CompleteActions from "./CompleteActions";
import CompleteHero from "./CompleteHero";
import SessionInsights from "./SessionInsights";
import SessionStats from "./SessionStats";
import TopicsReviewed from "./TopicsReviewed";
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