import {
    Target,
    CircleCheckBig,
    BookOpen,
    Clock3,
} from "lucide-react";

import { practiceReview } from "../../data/practiceReview";

export default function SessionStats() {

    const stats = [

        {
            title: "Accuracy",
            value: `${practiceReview.accuracy}%`,
            subtitle: `${practiceReview.correct}/${practiceReview.total} correct`,
            icon: Target,
            color: "text-cyan-400",
        },

        {
            title: "Questions",
            value: practiceReview.total,
            subtitle: "Completed",
            icon: CircleCheckBig,
            color: "text-emerald-400",
        },

        {
            title: "Topics Covered",
            value: practiceReview.topicsCovered,
            subtitle: "Encountered this session",
            icon: BookOpen,
            color: "text-yellow-400",
        },

        {
            title: "Duration",
            value: practiceReview.duration,
            subtitle: "Practice time",
            icon: Clock3,
            color: "text-violet-400",
        },

    ];

    return (

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => {

                const Icon = stat.icon;

                return (

                    <div
                        key={stat.title}
                        className="dashboard-card p-6"
                    >

                        <div className="flex items-center justify-between mb-5">

                            <p className="font-medium text-slate-300">
                                {stat.title}
                            </p>

                            <Icon className={`w-5 h-5 ${stat.color}`} />

                        </div>

                        <h2 className="text-4xl font-bold mb-2">
                            {stat.value}
                        </h2>

                        <p className="text-sm text-slate-400">
                            {stat.subtitle}
                        </p>

                    </div>

                );

            })}

        </div>

    );

}