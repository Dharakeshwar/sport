import { Link, Outlet, useParams } from "react-router-dom";

export default function GamePage() {
  const { gameName } = useParams(); // e.g., "kabaddi"

  return (
    <div className="game-page">
      <h1>{gameName.toUpperCase()} Tournament</h1>
      <nav className="game-navbar">
        <Link to="register">Register</Link>
        <Link to="teams">Teams</Link>
        <Link to="fixture">Fixture</Link>
        <Link to="leaderboard">Leaderboard</Link>
      </nav>
      <div className="game-content">
        <Outlet />
      </div>
    </div>
  );
}
