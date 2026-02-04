import Match from "../models/Match.js";
import Team from "../models/Team.js";
import Player from "../models/Player.js";
import Leaderboard from "../models/Leaderboard.js";

// 1) Create a match manually
export const createMatch = async (req, res) => {
  try {
    const match = new Match(req.body);
    await match.save();
    res.status(201).json(match);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2) Get all matches
export const getMatches = async (req, res) => {
  try {
    const matches = await Match.find();
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3) Update match winner (team games)
export const updateMatchResult = async (req, res) => {
  try {
    const { winner } = req.body;
    const match = await Match.findById(req.params.id);
    if (!match) return res.status(404).json({ message: "Match not found" });

    match.winner = winner;
    await match.save();

    res.json({ message: "Winner updated", match });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4) Generate fixtures for team games
export const generateTeamFixtures = async (req, res) => {
  try {
    const teams = await Team.find({});
    const shuffled = teams.sort(() => Math.random() - 0.5);

    const matches = [];
    for (let i = 0; i < shuffled.length; i += 2) {
      if (shuffled[i + 1]) {
        const match = new Match({
          participants: [shuffled[i].teamName, shuffled[i + 1].teamName],
          round: 1
        });
        await match.save();
        matches.push(match);
      }
    }
    res.json({ message: "Team fixtures generated", matches });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5) Set individual game winner directly
export const setIndividualWinner = async (req, res) => {
  try {
    const { game, winner } = req.body;

    await Leaderboard.updateOne(
      { game },
      { $set: { rankings: [{ position: 1, name: winner }] } },
      { upsert: true }
    );

    res.json({ message: "Individual winner saved to leaderboard" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
