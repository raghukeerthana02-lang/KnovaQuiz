type ExplanationCardProps = {
    explanation: string;
};

export default function ExplanationCard({
    explanation,
}: ExplanationCardProps) {
    return (
        <div className="w-full border-l-2 border-cyan-400 pl-4">
    <p className="text-slate-300 leading-7 whitespace-normal break-words">
        {explanation}
    </p>
</div>
    );
}