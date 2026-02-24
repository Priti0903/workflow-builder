
import express from "express";
import { executeWorkflow, getLastRuns } from "../controllers/run.controller.js";

const router = express.Router();

router.post("/", executeWorkflow);
router.get("/history", getLastRuns);

export default router;
