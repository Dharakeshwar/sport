import mongoose from "mongoose";

const leaderboardSchema = new mongoose.Schema({
  game: { type: String, required: true },
  rankings: [{ position: Number, name: String }]
});

export default mongoose.model("Leaderboard", leaderboardSchema);
