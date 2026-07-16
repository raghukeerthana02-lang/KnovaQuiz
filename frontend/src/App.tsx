import Navbar from "./components/Navbar"
import {Routes, Route} from "react-router-dom"
import Landing from "./pages/Landing"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import { useLocation } from "react-router-dom"
import DashboardPage from "./pages/DashboardPage"
import TeachPage from "./pages/TeachPage"
import GuidePage from "./pages/GuidePage"
import ClusterPage from "./pages/ClusterPage"
import StudyPlanPage from "./pages/StudyPlanPage"
import PracticeSetup from "./components/practice/PracticeSetup"
import QuizPage from "./components/quiz/QuizPage"
import PracticeCompletePage from "./components/practiceComplete/PracticeCompletePage"

function Placeholder({title}:{title:string}){
  return(
    <div className="flex justify-center items-center h-[70vh] text-xl text-slate-300">
      {title}
    </div>
  )
}

function App(){
  const location=useLocation()
  const hideNavbar=
    location.pathname==="/login"|| location.pathname==="/signup"
  
  return(
    <div className="min-h-screen text-white">
      {!hideNavbar && <Navbar/>}
      <Routes>
        <Route path="/" element={<Landing />}></Route>
        <Route path="/topics" element={<Placeholder title="Concept Map Coming soon"/>}></Route>
        <Route path="/teach/:microtopic" element={<TeachPage/>}/>
        <Route path="/dashboard" element={<DashboardPage />}></Route>
        <Route path="/interview/:topic" element={<Placeholder title="Interview Mode coming soon" />}></Route>
        <Route path="/signup" element={<SignupPage/>} />
        <Route path="/login" element={<LoginPage />}/>
        <Route path="/guide" element={<GuidePage/>}/>
        <Route path="/guide/:cluster" element={<ClusterPage/>}/>
        <Route path="/guide/plan" element={<StudyPlanPage/>}/>
        <Route path="/practice" element={<PracticeSetup/>}/>
        <Route path="/quiz" element={<QuizPage/>}/>
        <Route path="/finish" element={<PracticeCompletePage/>}/>

      </Routes>
    </div>
  )
}
export default App