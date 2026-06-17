import type { LucideIcon } from "lucide-react"

type LessonCardProps={
    title:string,
    icon:LucideIcon,
    content:string,
    borderColor:string
}
export default function LessonCard({
    title,
    icon: Icon,
    content,
    borderColor
}:LessonCardProps){
    return(
        <div className={`dashboard-class p-6 border-1-4 ${borderColor}`}>
            <div className="flex items-center gap-3 mb-4">
                <div className="text-2xl">
                    <Icon size={14}/>
                </div>
                <h3 className="text-xl font-semibold">
                    {title}
                </h3>
            </div>
            <p className="text-slate-300 leading-relaxed">
                {content}
            </p>
        </div>
    )
}