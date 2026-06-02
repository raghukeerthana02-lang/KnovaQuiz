import DashboardHero from "../components/dashboard/DashboardHero"
import MetricsGrid from "../components/dashboard/MetricsGrid"
import RecommendationCard from "../components/dashboard/RecommendationCard"
import DifficultyCard from "../components/dashboard/DifficultyCard"
export default function DashboardPage(){
    return(
        <div className="min-h-screen px-6 py-8 max-w-7xl mx-auto flex flex-col gap-8">
            <DashboardHero/>
            <MetricsGrid/>
            <div className="grid gap-4 lg:grid-cols-3 items-stretch">
                <div className="lg:col-span-2 flex">
                    <RecommendationCard/>
                </div>
                <DifficultyCard/>
            </div>
        </div>
    )
}