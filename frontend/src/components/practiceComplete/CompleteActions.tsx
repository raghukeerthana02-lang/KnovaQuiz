import {
    RotateCcw,
    BookOpen,
    SlidersHorizontal,
    LayoutDashboard,
} from "lucide-react";
import ActionCard from "./ActionCard";
export default function CompleteActions() {
    return (
        <div className="dashboard-card p-8">

            <p className="uppercase tracking-[0.2em] text-xs text-oceanGreen font-semibold mb-4">
                What's Next?
            </p>

            <h2 className="text-4xl font-bold mb-4">
                Keep Your Momentum Going
            </h2>

            <p className="text-slate-400 mb-6">
                Pick your next move below, every path keeps you moving forward.
            </p>

            <div className="grid grid-cols-2 gap-4">
                <ActionCard
    icon={<RotateCcw className="w-6 h-6 text-emerald-400" />}
    title="Resume Practice"
    subtitle="Continue with the same settings using a fresh set of questions."
/>

<ActionCard
    icon={<BookOpen className="w-6 h-6 text-cyan-400" />}
    title="Review Concepts"
    subtitle="Open Guide Mode for every concept answered incorrectly."
/>

<ActionCard
    icon={<SlidersHorizontal className="w-6 h-6 text-yellow-400" />}
    title="Configure Practice"
    subtitle="Choose a different topic, difficulty, or question count."
/>

<ActionCard
    icon={<LayoutDashboard className="w-6 h-6 text-purple-400" />}
    title="Dashboard"
    subtitle="Return to your learning dashboard and overall progress."
/>

            </div>

        </div>
    );
}