import { Copyright } from "lucide-react";
export default function Footer(){
    return (
    <footer className="mt-32 border-t border-sky-400/10">
        <div className="w-full max-w-7xl 2xl:max-w-[1400px] mx-auto px-6 py-12 grid md:grid-cols-3 gap-10 items-start">
            {/*LEFT*/}
            <div className="justify-self-start">
                <div className="text-sky-400 text-lg font-semibold mb-3">
                    KnovaQuiz
                </div>
                <p className="text-slate-400 text-sm max-w-xs">
                   Adaptive learning that understands how you think and guides what you learn next.
                </p>
                <p className="text-slate-500 text-xs mt-6 flex items-center gap-1 italic">
                    Built with curiosity, persistence and defiance.
                </p>
            </div>
            {/*CENTER*/}
            <div className="flex flex-col gap-2 text-slate-300 text-sm justify-self-center">
                <p className="text-white font-medium mb-2">
                    Product
                </p>
                <a className="hover:text-white transition">Concept Map</a>
                <a className="hover:text-white transition">Practice</a>
                <a className="hover:text-white transition">Dashboard</a>
                <a className="hover:text-white transition">Interview Mode</a>
            </div>
            {/*RIGHT*/}
            <div className="flex flex-col gap-2 text-slate-300 text-sm justify-self-end mr-8">
                <p className="text-white font-medium mb-2">
                    Resources
                </p>
                <a
                    href="https://github.com"
                    target="_blank"
                    className="hover:text-white transition"
                >
                    GitHub
                </a>
                <a className="hover:text-white transition">
                    Privacy
                </a>
                <a className="hover:text-white transition">
                    Contact
                </a>               
            </div>
        </div>
        <p className="flex items-center justify-center gap-1 text-slate-500 text-xs pb-4">
            KnovaQuiz <Copyright size={11}/> {new Date().getFullYear()}
        </p>

    </footer>
);
}