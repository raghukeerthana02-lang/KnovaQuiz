import FeatureCard from "./FeatureCard";
import { GraduationCap, Compass, Stethoscope } from "lucide-react";
export default function FeatureSection(){
    return(
        <div className="mt-16 max-w-6xl mx-auto grid md:grid-cols-3 gap-15">
            <FeatureCard
            icon={<GraduationCap size={36}/>}
            title="Teach mode"
            subtext="You pick the gaps. We close them."
            description="Choose exactly what you don't know and we break it down, test you, and rebuild your understanding from the ground up."          
            cta="Enter Teach Mode"            
            />
            <FeatureCard
            icon={<Compass size={36}/>}
            title="Guide Mode"
            subtext="Brand new? We've got the whole map."
            description="No idea where to start? We lay out the full curriculum, pick your next concept, and build you up completely."
          
            cta="Enter Guide Mode"
            />
            <FeatureCard
            icon={<Stethoscope size={36} />}
            title="Diagnose Mode"
            subtext="Find out how bad it really is."
            description="No sugercoating. We probe every concept, surface the weak spots you didn't know you had, and show you exactly where you stand. "
        
            cta="Enter Diagnose Mode"
            />

        </div>
    )
}