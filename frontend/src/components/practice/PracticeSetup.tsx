import PracticeHero from "./PracticeHero";
import PracticeStats from "./PracticeStats";
import PracticeConfigBox from "./PracticeConfigBox";

export default function PracticeSetup() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <PracticeHero />
            <PracticeStats />
            <PracticeConfigBox />
        </div>
    );
}
