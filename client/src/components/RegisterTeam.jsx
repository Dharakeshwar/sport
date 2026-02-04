import { useState } from "react";
import axios from "axios";

export default function RegisterTeam() {
  const [game, setGame] = useState("");
  const [teamName, setTeamName] = useState("");
  const [members, setMembers] = useState([{ name: "", hostelRoom: "" }]);

  const handleMemberChange = (index, e) => {
    const newMembers = [...members];
    newMembers[index][e.target.name] = e.target.value;
    setMembers(newMembers);
  };

  const addMember = () => setMembers([...members, { name: "", hostelRoom: "" }]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/teams", { game, teamName, members });
    alert("Team Registered!");
  };

  return (
    <div className="form-container">
      <h2>Register Team</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Game" value={game} onChange={e => setGame(e.target.value)} />
        <input type="text" placeholder="Team Name" value={teamName} onChange={e => setTeamName(e.target.value)} />
        <h3>Team Members</h3>
        {members.map((m, i) => (
          <div key={i} className="member-input">
            <input name="name" placeholder="Name" value={m.name} onChange={e => handleMemberChange(i, e)} />
            <input name="hostelRoom" placeholder="Hostel Room" value={m.hostelRoom} onChange={e => handleMemberChange(i, e)} />
          </div>
        ))}
        <button type="button" onClick={addMember}>Add Member</button>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
