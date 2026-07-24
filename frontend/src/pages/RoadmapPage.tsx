import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function RoadmapPage() {
    return (

        <div className="p-10">

            <div className="dashboard-card p-10 text-center">
                <div className="flex flex-nowrap items-center justify-center gap-3">
                    <GraduationCap size={32}/>
                    <h1 className="text-3xl font-bold">

                        My Roadmap

                    </h1>
                </div>

                <p className="text-slate-400 mt-4">

                    You haven't created a personalized roadmap yet.

                </p>

                <Link
                    to="/guide"
                    className="dashboard-button mt-8 inline-flex"
                >

                    Go to Guide

                </Link>

            </div>

        </div>

    );
}