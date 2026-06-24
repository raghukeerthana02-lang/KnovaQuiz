type Props={
    name:string,
    description:string,
    selected:boolean,
    onClick:()=>void
}
export default function TopicCard({
    name,
    description,
    selected,
    onClick,
}:Props){
    return(
        <div onClick={onClick} className={`cursor-pointer rounded-2xl border p-7 min-h-45 transition w-full flex flex-col gap-3 ${selected ? "border-cyan-400 bg-cyan-500/10 shadow-[inset_0_0_20px_rgba(6,182,212,0.15)]" : "border-white/10 hover:bg-white/5 hover:border-white/20"}`}>
            <h3 className="text-slate-100 text-2xl font-semibold leading-snug">
                {name}
            </h3>
            <p className="text-slate-400">
                {description}
            </p>
        </div>
    )
}