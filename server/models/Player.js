import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
  game: { type: String, required: true },
  name: { type: String, required: true },
  hostelRoom: String
});

export default mongoose.model("Player", playerSchema);
