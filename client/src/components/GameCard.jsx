export default function GameCard({ game, description, registerLink }) {
  return (
    <div className="game-card">
      <h2>{game}</h2>
      <p>{description}</p>
      <a href={registerLink} className="btn">Register</a>
    </div>
  );
}
