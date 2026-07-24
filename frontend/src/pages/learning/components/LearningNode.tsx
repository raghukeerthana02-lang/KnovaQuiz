import {

    CheckCircle2,

    Circle,

    PlayCircle,

} from "lucide-react";

type Props = {

    title: string;

    status: "completed" | "current" | "upcoming";

};

export default function LearningNode({

    title,

    status,

}: Props) {

    return (

        <button

            className="w-full rounded-xl px-4 py-3 flex items-center gap-3 hover:bg-white/5"

        >

            {

                status === "completed"

                ? <CheckCircle2 size={18} className="text-emerald-400"/>

                : status === "current"

                ? <PlayCircle size={18} className="text-cyan-400"/>

                : <Circle size={18} className="text-slate-500"/>

            }

            <span>

                {title}

            </span>

        </button>

    );

}