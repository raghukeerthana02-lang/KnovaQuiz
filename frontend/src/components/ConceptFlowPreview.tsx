import StatsPanel from "../components/StatsPanel"
type NodeProps={
    title:string
    mastery?:number
    status?: "complete"|"current"|"locked"
}
function Node({title, mastery, status}:NodeProps){
    let border="border-slate-700"
    let text="text-slate-300"
    if (status==="complete"){
        border = "border-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.35)]"
        text = "text-emerald-300"
    }
    if (status === "current") {
        border = "border-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.45)]"
        text = "text-sky-300"
}
    if (status==="locked"){
        border="border-slate-700 opacity-60"
        text="text-slate-600"
    }
    return(
        <div className={`px-6 py-4 rounded-xl border ${border} bg-[#13283f] ${status !== "locked" ? "transition hover:scale-[1.03]" : ""}`}>
            <div className="flex items-center gap-3">
                <div className="flex flex-col items-center">
                    {status === "complete" && (
                        <span className="w-9 h-9 rounded-full border border-emerald-400 flex items-center justify-center text-base text-emerald-300">
                            ✓
                        </span>
                    )}
                    {status === "current" && (
                        <span className="relative w-9 h-9">
                            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 animate-pulse opacity-80" />
                            <span className="absolute inset-[3px] rounded-full bg-[#13283f]" />
                        </span>
                    )}

                    {!status && mastery !== undefined && (
                        <span className="relative w-9 h-9">
                            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 animate-pulse opacity-80" />
                            <span className="absolute inset-[3px] rounded-full bg-[#13283f]" />
                        </span>
                    )}

                    {status === "locked" && (
                        <span className="text-slate-500 text-2xl">
                            🔒
                        </span>
                    )}

                </div>
                <div>
                    <div className={`font-semibold ${text}`}>
                        {title}
                    </div>

                    {mastery !== undefined && (
                        <div className="text-xs mt-1 text-slate-400">
                            Mastery: {mastery}%
                        </div>
                    )}

                    {status === "locked" && (
                        <div className="text-xs mt-1 text-slate-400">
                            Locked
                        </div>
                    )}
                </div>
            </div>
           
        </div>       
    )
}
function Connector(){
    return(
        <div className="flex flex-col items-center my-1">
            <div className="w-px h-10 bg-gradient-to-b from-sky-400/40 to-sky-400/10"/>
            <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-sky-400/70" />
        </div>
    )
}
function NextNode(){
    return(
        <div className="px-6 py-4 rounded-xl border border-sky-400 bg-[#13283f] shadow-[0_0_16px_rgba(56,189,248,0.25)] transition hover:scale-[1.03]">
             <div className="flex items-center gap-2 text-base text-sky-300 font-semibold">
                <span className="text-sky-400 text-lg">
                    ✦
                </span>
                Next Up
            </div>

            <div className="text-sm text-sky-300 leading-6 font-semibold mt-1">
                Medium Practice
            </div>
            <div className="text-sm text-emerald-400 tracking-wide">
                Recommended
            </div>
        </div>
    )
}
export default function ConceptFlowPreview(){
    return(
        <>
        <div className="flex flex-col items-center gap-6">
            {/*Top Row*/}
            <div className="flex items-center gap-8">
                <Node title="Addition" mastery={92} status="complete"/>
                <div className="flex items-center">
                    <div className="w-10 h-px bg-gradient-to-r from-sky-400/40 to-sky-400/10" />
                    <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent rotate-270 border-r-transparent border-t-sky-400/70" />
                </div>
                <Node title="Multiplication" mastery={68} status="current"/>
            </div>
            {/*Vertical connector */}
            <Connector/>
            <NextNode/>
            <Connector/>
            <Node title="Division" mastery={45} status="current"/>
            <Connector/>
            <Node title="Fractions" status="locked"/>
        </div>
        <StatsPanel />
        </>
    )
}