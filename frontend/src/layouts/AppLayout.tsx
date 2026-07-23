import { Outlet } from "react-router-dom";
import AppSidebar from "../components/app-sidebar/AppSidebar";

export default function AppLayout() {
    return (
        <div className="flex h-screen bg-oceanDeep">

            <AppSidebar />

            <main className="flex-1 overflow-y-auto">

                <Outlet />

            </main>

        </div>
    );
}