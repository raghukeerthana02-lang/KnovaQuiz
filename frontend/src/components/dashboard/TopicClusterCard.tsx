type CLusterProps={
    label:string
    value:number
    color:string
}
function ClusterBar({
    label,
    value,
    color,
}:CLusterProps){
    return(
        <div className="space-y-2">
            <div className="flex justify-between text-sm">
                <span>{label}</span>
                <span style={{color}}>
                    {value}%
                </span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full rounded-full"
                    style={{
                        width: `${value}%`,
                        backgroundColor:color,
                    }}
                    />
            </div>
        </div>
    )
}
export default function TopicClusterCard(){
    return (
    <div className="dashboard-card p-6 h-full">
      <h3 className="text-lg font-semibold mb-6">
        Mastery by Topic Cluster
      </h3>

      <div className="space-y-5">
        <ClusterBar
          label="Linear Algebra"
          value={78}
          color="#10B981"
        />

        <ClusterBar
          label="Probability"
          value={71}
          color="#10B981"
        />

        <ClusterBar
          label="Regression"
          value={63}
          color="#38BDF8"
        />

        <ClusterBar
          label="Neural Networks"
          value={55}
          color="#F59E0B"
        />

        <ClusterBar
          label="NLP"
          value={42}
          color="#EF4444"
        />
      </div>
    </div>       
    )
}