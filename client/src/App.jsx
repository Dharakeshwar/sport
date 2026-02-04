import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Games from "./pages/Games";
import Fixtures from "./pages/Fixtures";
import Leaderboards from "./pages/Leaderboards";
import Contact from "./pages/Contact";
import RegisterTeam from "./components/RegisterTeam";
import RegisterIndividual from "./components/RegisterIndividual";
import AdminPanel from "./components/AdminPanel";
import GamePage from "./pages/games/GamePage";
import TeamList from "./components/TeamList";                // <-- new
import FixtureDiagram from "./components/FixtureDiagram";    // <-- new
import Leaderboard from "./components/Leaderboard";          // <-- new
import "./index.css";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/fixtures" element={<Fixtures />} />
          <Route path="/leaderboards" element={<Leaderboards />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register/team" element={<RegisterTeam />} />
          <Route path="/register/individual" element={<RegisterIndividual />} />
          <Route path="/admin" element={<AdminPanel />} />

           <Route path="/games/:gameName" element={<GamePage />}>
    <Route path="register" element={<RegisterTeam />} />
    <Route path="teams" element={<TeamList />} />
    <Route path="fixture" element={<FixtureDiagram />} />
    <Route path="leaderboard" element={<Leaderboard />} />
  </Route>
</Routes>
        <Footer />
      </div>
    </Router>
  );
}
