import express from "express";
import { registerTeam, getTeams } from "../controllers/teamController.js";

const router = express.Router();
router.post("/", registerTeam);
router.get("/", getTeams);

export default router;
