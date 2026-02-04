import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  game: { type: String, required: true },
  teamName: { type: String, required: true },
  members: [{ name: String, hostelRoom: String }],
});

export default mongoose.model("Team", teamSchema);
