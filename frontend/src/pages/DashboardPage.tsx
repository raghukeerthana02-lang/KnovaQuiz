import DashboardHero from "../components/dashboard/DashboardHero"
import MetricsGrid from "../components/dashboard/MetricsGrid"
import RecentActivityCard from "../components/dashboard/RecentActivityCard"
import TopicClusterCard from "../components/dashboard/TopicClusterCard"
import MasteryProgressionCard from "../components/dashboard/MasteryProgressionCard"
import ConfidenceAccuracyCard from "../components/dashboard/ConfidenceAccuracyCard"
export default function DashboardPage(){
    return(
        <div className="min-h-screen px-6 py-8 max-w-7xl mx-auto flex flex-col gap-10">
            <DashboardHero/>
            
            <MetricsGrid/>
            
            <div className="grid gap-4 lg:grid-cols-2">
                <RecentActivityCard/>
                <TopicClusterCard/>
            </div>
            <MasteryProgressionCard/>
            <ConfidenceAccuracyCard/>
        </div>
    )
}