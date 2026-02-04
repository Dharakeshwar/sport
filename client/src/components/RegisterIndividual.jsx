import { useState } from "react";
import axios from "axios";

export default function RegisterIndividual() {
  const [game, setGame] = useState("");
  const [name, setName] = useState("");
  const [hostelRoom, setHostelRoom] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/players", { game, name, hostelRoom });
    alert("Player Registered!");
  };

  return (
    <div className="form-container">
      <h2>Register Individual</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Game" value={game} onChange={e => setGame(e.target.value)} />
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input type="text" placeholder="Hostel Room" value={hostelRoom} onChange={e => setHostelRoom(e.target.value)} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
