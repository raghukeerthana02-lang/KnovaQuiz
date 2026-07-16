import { ArrowRight, LayoutDashboard, RotateCcw } from "lucide-react";
import {Link} from "react-router-dom"

export default function CompleteActions() {
    return (
        <div className="dashboard-card p-8">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

                {/* Left */}

                <div>

                    <p className="uppercase tracking-[0.2em] text-oceanGreen text-sm font-semibold mb-3">
                        What's Next?
                    </p>

                    <h2 className="text-3xl font-bold mb-4">
                        Keep Your Momentum Going
                    </h2>

                    <p className="text-slate-400 max-w-2xl leading-7">
                        Review the concepts you missed, continue another practice
                        session, or head back to your dashboard to track your
                        overall learning progress.
                    </p>

                </div>

                {/* Right */}

                <div className="flex flex-cols gap-4">

                    <button
                        className="
                            w-48 px-6 py-2.5 rounded-2xl
                            btn-ocean
                            text-white
                            font-semibold

                            flex items-center justify-center gap-2

                            hover:scale-[1.02]
                            transition-all duration-300
                        "
                    >
                        <RotateCcw className="w-5 h-5 shrink-0"/>

                        <span className="whitespace-nowrap">
                            <Link to="/quiz">
                                Practice Again
                            </Link>
                        </span>
                        

                        <ArrowRight className="w-5 h-5 shrink-0"/>
                    </button>

                    <button
                        className="
                            w-48 px-6 py-2.5 rounded-2xl
                            border border-slate-700
                            bg-slate-900

                            text-slate-200
                            font-semibold

                            flex items-center justify-center gap-2

                            hover:border-cyan-500/40
                            hover:bg-slate-800

                            transition-all duration-300
                        "
                    >
                        <LayoutDashboard className="w-5 h-5 shrink-0"/>

                        <span className="whitespace-nowrap" >
                            <Link to="/dashboard">
                                Dashboard
                            </Link>
                            
                        </span>
                    </button>

                </div>

            </div>

        </div>
    );
}