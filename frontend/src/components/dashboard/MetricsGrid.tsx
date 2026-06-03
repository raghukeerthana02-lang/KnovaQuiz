import DifficultyCard from "./DifficultyCard"
function MetricCard({
    title,
    value,
    subtitle,
    footer
}:{
    title:string
    value:string
    subtitle:string
    footer:string
}){
    return(
        <div className="dashboard-card p-6 h-full flex flex-col">
            <h3 className="text-lg font-semibold mb-5">
                {title}
            </h3>

        <div className="flex-1 flex flex-col justify-center">
            <h3 className="text-4xl font-bold text-cyan-300">
            {value}
            </h3>

            <p className="text-emerald-300 text-sm mt-3">
            {subtitle}
            </p>
        </div>

        <p className="text-xs text-slate-300 mt-4">
            {footer}
        </p>
        </div>
    )
}
export default function MetricsGrid(){
    return(
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard
                title="Overall Mastery"
                value="62%"
                subtitle="+4% this week"
                footer="Across all completed topics"
            />
            <MetricCard
                title="Questions Solved"
                value="284"
                subtitle="+18 today"
                footer="Total Practice completed"
            />

            <MetricCard
                title="Topics Covered"
                value="31/50"
                subtitle="19 remaining"
                footer="Curriculum Progression"
            />

            <DifficultyCard/>
        </div>
    )
}