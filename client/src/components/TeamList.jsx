import { useEffect, useState } from "react";
import axios from "axios";

export default function TeamList({ game }) {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/teams?game=${game}`)
      .then((res) => setTeams(res.data))
      .catch((err) => console.error(err));
  }, [game]);

  return (
    <div className="team-list">
      <h2>{game} Teams</h2>
      {teams.length === 0 ? <p>No teams yet</p> :
        <ul>
          {teams.map((t) => (
            <li key={t._id}>
              <strong>{t.teamName}</strong> ({t.members.length} members)
            </li>
          ))}
        </ul>
      }
    </div>
  );
}
