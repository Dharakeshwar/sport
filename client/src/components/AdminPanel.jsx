import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminPanel() {
  const [matches, setMatches] = useState([]);
  const [individualPlayers, setIndividualPlayers] = useState([]);
  const [selectedIndividualWinner, setSelectedIndividualWinner] = useState("");

  useEffect(() => {
    fetchMatches();
    fetchIndividuals();
  }, []);

  const fetchMatches = async () => {
    const res = await axios.get("http://localhost:5000/api/matches");
    setMatches(res.data);
  };

  const fetchIndividuals = async () => {
    const res = await axios.get("http://localhost:5000/api/individuals");
    setIndividualPlayers(res.data);
  };

  const updateWinner = async (id, winner) => {
    await axios.put(`http://localhost:5000/api/matches/${id}`, { winner });
    alert("Winner Updated!");
    fetchMatches();
  };

  const generateFixtures = async () => {
    await axios.post("http://localhost:5000/api/matches/generate", { gameType: "team" });
    alert("Fixtures Generated!");
    fetchMatches();
  };

  const setIndividualWinner = async () => {
    if (!selectedIndividualWinner) return alert("Please select a winner");
    await axios.post("http://localhost:5000/api/matches/individual-winner", {
      game: "Running", // or chess/free fire depending on your selection
      winner: selectedIndividualWinner,
    });
    alert("Individual game winner set!");
  };

  return (
    <div className="admin-panel">
      <h2>Admin Panel - Match Results</h2>

      <button onClick={generateFixtures}>Generate Team Fixtures</button>

      {matches.map((m) => (
        <div key={m._id} className="match-item">
          <span>{m.participants.join(" vs ")}</span>
          <select
            defaultValue={m.winner || ""}
            onChange={(e) => updateWinner(m._id, e.target.value)}
          >
            <option value="">Select Winner</option>
            {m.participants.map((p, idx) => (
              <option key={idx} value={p}>{p}</option>
            ))}
          </select>
        </div>
      ))}

      <h3>Set Individual Game Winner</h3>
      <select
        value={selectedIndividualWinner}
        onChange={(e) => setSelectedIndividualWinner(e.target.value)}
      >
        <option value="">Select Player</option>
        {individualPlayers.map((p) => (
          <option key={p._id} value={p.name}>{p.name}</option>
        ))}
      </select>
      <button onClick={setIndividualWinner}>Save Winner</button>
    </div>
  );
}
