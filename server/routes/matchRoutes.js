import express from "express";
import { createMatch, getMatches, updateMatchResult } from "../controllers/matchController.js";

const router = express.Router();
router.post("/", createMatch);
router.get("/", getMatches);
router.put("/:id", updateMatchResult);

export default router;
