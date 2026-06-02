import DashboardHero from "../components/dashboard/DashboardHero"
import MetricsGrid from "../components/dashboard/MetricsGrid"
import RecommendationCard from "../components/dashboard/RecommendationCard"
export default function DashboardPage(){
    return(
        <div className="min-h-screen px-6 py-8 max-w-7xl mx-auto flex flex-col gap-8">
            <DashboardHero/>
            <MetricsGrid/>
            <RecommendationCard/>
        </div>
    )
}