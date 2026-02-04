import GameCard from "../components/GameCard";

export default function Games() {
  const games = [
    { game: "Kabaddi", description: "Team game", registerLink: "/register/team" },
    { game: "Running", description: "Individual race", registerLink: "/register/individual" }
  ];

  return (
    <div className="games">
      <h2>Games</h2>
      <div className="game-list">
        {games.map((g, i) => <GameCard key={i} {...g} />)}
      </div>
    </div>
  );
}
