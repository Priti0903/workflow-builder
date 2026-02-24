
import Workflow from "../models/workflow.model.js";
import Run from "../models/run.model.js";
import callGemini from "../services/gemini.service.js";

export const executeWorkflow = async (req, res) => {
  try {
    const { workflowId, input } = req.body;
    const workflow = await Workflow.findById(workflowId);
    if (!workflow) return res.status(404).json({ message: "Workflow not found" });

    let current = input;
    let outputs = [];

    for (const step of workflow.steps) {
      current = await callGemini(step, current);
      outputs.push(current);
    }

    await Run.create({ workflowName: workflow.name, input, outputs });

    res.json({ outputs });
  } catch (err) {
    res.status(500).json({ message: "Execution failed" });
  }
};

export const getLastRuns = async (req, res) => {
  const runs = await Run.find().sort({ createdAt: -1 }).limit(5);
  res.json(runs);
};
