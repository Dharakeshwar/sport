import mongoose from "mongoose";

const matchSchema = new mongoose.Schema({
  game: { type: String, required: true },
  participants: [String],
  winner: String,
  round: String
});

export default mongoose.model("Match", matchSchema);
