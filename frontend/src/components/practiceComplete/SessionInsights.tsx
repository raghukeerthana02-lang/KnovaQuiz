import { Check, X } from "lucide-react";
import { sessionActivity } from "./mockActivity";

export default function SessionInsights() {

    return (

        <div className="dashboard-card p-6 h-[420px] flex flex-col">

            <h2 className="text-2xl font-bold">

                Session Activity

            </h2>

            <p className="text-slate-400 text-sm mt-1 mb-6">

                Everything right during today's practice.

            </p>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin">

                {sessionActivity.map((item) => (

                    <div
                        key={item.topic}
                        className="flex items-center gap-4"
                    >

                        {/* Icon */}

                        <div
                            className={`

                            w-10
                            h-10
                            rounded-xl
                            flex
                            items-center
                            justify-center
                            bg-emerald-500/10
                            

                        `}
                        >



                                <Check className="w-5 h-5 text-emerald-400"/>


                        </div>

                        {/* Text */}

                        <div className="flex-1">

                            <h3 className="font-semibold">

                                {item.topic}

                            </h3>

                            <p className="text-sm text-slate-400">

                                {item.subtitle}

                            </p>

                        </div>



                        

                    </div>

                ))}

            </div>

        </div>

    );

}