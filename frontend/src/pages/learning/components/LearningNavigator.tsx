import LearningNode from "./LearningNode";

export type Topic = {

    title: string;

    status: "completed" | "current" | "upcoming";

};

type Props = {

    title: string;

    topics: Topic[];

};

export default function LearningNavigator({

    title,

    topics,

}: Props) {

    return (

        <aside className="w-80 border-l border-white/10 bg-[#081a2b]">

            <div className="p-6 border-b border-white/10">

                <h2 className="text-lg font-semibold">

                    {title}

                </h2>

            </div>

            <div className="p-4 space-y-2">

                {topics.map((topic) => (

                    <LearningNode

                        key={topic.title}

                        {...topic}

                    />

                ))}

            </div>

        </aside>

    );

}