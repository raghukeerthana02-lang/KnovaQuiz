import { CircleCheck } from "lucide-react";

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
        <div onClick={onClick} className={`relative dashboard-card p-5 cursor-pointer transition ${selected ? "card-selected" : ""}`}>
            {selected && (
                <div className="absolute top-3 right-3 text-cyan-400">
                    <CircleCheck size={18} color="green" />
                </div>
            )}
            <h3 className="font-semibold text-lg mb-2">
                {name}
            </h3>
            <p className="text-slate-400 text-sm">
                {description}
            </p>
        </div>
    )
}