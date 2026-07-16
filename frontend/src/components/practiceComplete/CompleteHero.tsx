import { CircleCheckBig } from "lucide-react";

export default function CompleteHero() {

    return (

        <div className="p-8">

            <div className="flex items-center justify-between">

                <div>

                    <p className="uppercase tracking-[0.2em] text-oceanGreen font-semibold text-sm mb-3">

                        Practice Complete

                    </p>

                    <h1 className="text-5xl font-bold mb-4">

                        Great Work!

                    </h1>

                    <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">

                        You've completed today's practice session. Here's a quick
                        overview of your performance and the concepts worth revisiting.

                    </p>

                </div>

                <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center">

                    <CircleCheckBig className="w-10 h-10 text-emerald-400"/>

                </div>

            </div>

        </div>

    );

}