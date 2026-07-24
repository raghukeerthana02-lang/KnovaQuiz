import Navbar from "./components/Navbar"
import {Routes, Route} from "react-router-dom"
import Landing from "./pages/Landing"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import { useLocation } from "react-router-dom"
import DashboardPage from "./pages/dashboard/DashboardPage"
import TeachPage from "./pages/TeachPage"
import GuidePage from "./pages/GuidePage"
import ClusterPage from "./pages/ClusterPage"
import StudyPlanPage from "./pages/StudyPlanPage"
import PracticeSetup from "./components/practice/PracticeSetup"
import QuizPage from "./components/quiz/QuizPage"
import PracticeCompletePage from "./pages/practice/PracticeCompletePage"
import AppLayout from "./layouts/AppLayout"
import LearningPage from "./pages/learning/LearningPage"
import CurriculumPage from "./pages/CurriculumPage"
import RoadmapPage from "./pages/RoadmapPage"
import ReviewPage from "./pages/ReviewPage"
import LearningWorkspace from "./pages/learning/LearningWorkspace"

function Placeholder({title}:{title:string}){
  return(
    <div className="flex justify-center items-center h-[70vh] text-xl text-slate-300">
      {title}
    </div>
  )
}

function App(){
  const location=useLocation()
  const appRoutes = [
  "/dashboard",
  "/learn",
  "/practice",
  "/interview",
  "/flashcards",
  "/settings",
  "/guide",
  "/teach",
  "/quiz",
  "/finish",
];

const hideNavbar =
  location.pathname === "/login" ||
  location.pathname === "/signup" ||
  appRoutes.some((route) => location.pathname.startsWith(route));
  
  return(
    <div className="min-h-screen text-white">
      {!hideNavbar && <Navbar/>}
      <Routes>

  {/* Public Routes */}

  <Route path="/" element={<Landing />} />
  <Route path="/login" element={<LoginPage />} />
  <Route path="/signup" element={<SignupPage />} />

  {/* App Layout */}

  <Route element={<AppLayout />}>

    <Route path="/dashboard" element={<DashboardPage />} />

    <Route path="/learn" element={<LearningPage />} />

    <Route path="/teach/:microtopic" element={<TeachPage />} />

    <Route path="/guide" element={<GuidePage />} />

    <Route path="/guide/:cluster" element={<ClusterPage />} />

    <Route path="/guide/plan" element={<StudyPlanPage />} />

    <Route path="/practice" element={<PracticeSetup />} />

    <Route path="/quiz" element={<QuizPage />} />

    <Route path="/finish" element={<PracticeCompletePage />} />

    <Route
      path="/interview"
      element={<Placeholder title="Interview Coming Soon" />}
    />

    <Route
      path="/flashcards"
      element={<Placeholder title="Flashcards Coming Soon" />}
    />

    <Route
      path="/settings"
      element={<Placeholder title="Settings Coming Soon" />}
    />
    <Route path="/learn/curriculum" element={<CurriculumPage />} />

    <Route path="/learn/roadmap" element={<RoadmapPage />} />

    <Route path="/learn/review" element={<ReviewPage />} />
      </Route>
    <Route path="/learn/curriculum" element={<LearningWorkspace mode="curriculum" />} />

<Route path="/learn/roadmap" element={<LearningWorkspace mode="roadmap" />} />

<Route path="/learn/review" element={<LearningWorkspace mode="review" />} />

</Routes>
    </div>
  )
}
export default App