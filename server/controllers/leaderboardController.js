import Leaderboard from "../models/Leaderboard.js";

export const getLeaderboard = async (req, res) => {
  try {
    const board = await Leaderboard.find();
    res.json(board);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLeaderboard = async (req, res) => {
  try {
    const { game, rankings } = req.body;
    let board = await Leaderboard.findOne({ game });
    if (!board) {
      board = new Leaderboard({ game, rankings });
    } else {
      board.rankings = rankings;
    }
    await board.save();
    res.json(board);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
