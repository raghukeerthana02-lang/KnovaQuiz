function MetricCard({
    title,
    value,
    subtitle,
}:{
    title:string
    value:string
    subtitle:string
}){
    return(
        <div className="dashboard-card dashboard-card-hover p-5">
            <p className="text-s uppercase tracking-wide text-slate-400">
                {title}
            </p>
            <h3 className="text-3xl font-bold mt-3 text-cyan-300">
                {value}
            </h3>
            <p className="text-sm text-emerald-300 mt-2">
                {subtitle}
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
            />
            <MetricCard
                title="Questions Solved"
                value="284"
                subtitle="+18 today"
            />

            <MetricCard
                title="Topics Covered"
                value="31/50"
                subtitle="19 remaining"
            />

            <MetricCard
                title="Learning Profile"
                value="Explorer"
                subtitle="Diagnose-first learner"
            />
        </div>
    )
}