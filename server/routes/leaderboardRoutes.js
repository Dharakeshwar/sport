import express from "express";
import { getLeaderboard, updateLeaderboard } from "../controllers/leaderboardController.js";

const router = express.Router();
router.get("/", getLeaderboard);
router.post("/", updateLeaderboard);

export default router;
