import { useEffect, useState } from "react";
import axios from "axios";
import FixtureDiagram from "../components/FixtureDiagram";

export default function Fixtures() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/matches").then(res => setMatches(res.data));
  }, []);

  return <FixtureDiagram matches={matches} />;
}
