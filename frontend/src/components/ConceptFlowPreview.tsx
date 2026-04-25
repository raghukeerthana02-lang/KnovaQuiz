type NodeProps={
    title:string
    mastery?:number
    status?: "complete"|"current"|"locked"
}
function Node({title, mastery, status}:NodeProps){
    let border="border-slate-700"
    let text="text-slate-300"
    if (status==="complete"){
        border="border-oceanGlow"
        text="text-oceanGlow"
    }
    if (status==="locked"){
        border="border-slate-800"
        text="text-slate-600"
    }
    return(
        <div className={`px-6 py-4 rounded-xl border ${border} bg-oceanNavy shadow-sm`}>
            <div className="font-semibold">{title}</div>
            {mastery !== undefined &&(
            <div className="text-xs mt-1 text-slate-400">
                Mastery: {mastery}%
            </div>
        )}
        </div>       
    )
}
export default function ConceptFlowPreview(){
    return(
        <div className="flex flex-col gap-6">
            <Node title="Addition" mastery={92} status="complete"/>
            <Node title="Multiplication" mastery={68} status="current"/>
            <Node title="Division" mastery={45}/>
            <Node title="Fractions" status="locked"/>

        </div>
    )
}