import express from "express";
import { registerPlayer, getPlayers } from "../controllers/individualController.js";

const router = express.Router();
router.post("/", registerPlayer);
router.get("/", getPlayers);

export default router;
