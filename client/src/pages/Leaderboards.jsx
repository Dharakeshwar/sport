import { useEffect, useState } from "react";
import axios from "axios";
import Leaderboard from "../components/Leaderboard";

export default function Leaderboards() {
  const [board, setBoard] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/leaderboard").then(res => setBoard(res.data[0]?.rankings || []));
  }, []);

  return <Leaderboard data={board} />;
}
