import { TriangleAlert } from "lucide-react";
type Props={
    text:string
};
export default function CommonMistake({
    text
}:Props){
     return (
    <div className="dashboard-card p-6 mt-6 border-l-4 border-red-500">

      <div className="flex items-center gap-3 mb-3">

        <TriangleAlert
          size={22}
          className="text-red-400"
        />

        <h3 className="text-xl font-semibold">
          Common Mistake
        </h3>

      </div>

      <p className="italic text-slate-300 leading-8">
        {text}
      </p>

    </div>
  );
}