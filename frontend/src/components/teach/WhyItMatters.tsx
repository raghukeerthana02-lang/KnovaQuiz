import { Lightbulb } from "lucide-react";
type Props={
    text:string
};
export default function WhyItMatters({
    text
}:Props){
     return (
    <div className="dashboard-card p-6 mt-8 border-l-4 border-yellow-400">
      <div className="flex items-center gap-3 mb-3">
        <Lightbulb className="text-yellow-400" size={22} />
        <h3 className="text-xl font-semibold">
          Why it matters
        </h3>
      </div>

      <p className="italic text-slate-300 leading-8">
        {text}
      </p>
    </div>
  );
}