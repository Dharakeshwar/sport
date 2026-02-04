import { useEffect, useState } from "react";
import axios from "axios";

export default function Leaderboard({ game }) {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/leaderboard?game=${game}`)
      .then((res) => setLeaders(res.data.rankings || []))
      .catch((err) => console.error(err));
  }, [game]);

  return (
    <div className="leaderboard">
      <h2>{game} Leaderboard</h2>
      {leaders.length === 0 ? <p>No data yet</p> :
        <ol>
          {leaders.map((entry, index) => (
            <li key={index}>{entry.position}. {entry.name}</li>
          ))}
        </ol>
      }
    </div>
  );
}
