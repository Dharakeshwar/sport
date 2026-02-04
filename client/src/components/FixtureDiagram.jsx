import { useEffect, useState } from "react";
import axios from "axios";

export default function FixtureDiagram({ game }) {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/matches?game=${game}`)
      .then((res) => setMatches(res.data))
      .catch((err) => console.error(err));
  }, [game]);

  return (
    <div className="fixture-diagram">
      <h2>{game} Fixtures</h2>
      {matches.length === 0 ? <p>No matches yet</p> :
        matches.map((m) => (
          <div key={m._id}>
            {m.participants.join(" vs ")}
            {m.winner && <span> → Winner: {m.winner}</span>}
          </div>
        ))
      }
    </div>
  );
}
