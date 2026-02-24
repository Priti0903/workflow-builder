
import express from "express";
import Workflow from "../models/workflow.model.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, steps } = req.body;
  if (!name || steps.length < 2 || steps.length > 4) {
    return res.status(400).json({ message: "Workflow must have 2-4 steps" });
  }
  const unique = [...new Set(steps)];
  if (unique.length !== steps.length) {
    return res.status(400).json({ message: "Steps must be unique" });
  }
  const wf = await Workflow.create({ name, steps });
  res.json(wf);
});

router.get("/", async (req, res) => {
  const data = await Workflow.find().sort({ createdAt: -1 });
  res.json(data);
});

export default router;
