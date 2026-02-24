
import mongoose from "mongoose";

const workflowSchema = new mongoose.Schema({
  name: { type: String, required: true },
  steps: { type: [String], required: true }
}, { timestamps: true });

export default mongoose.model("Workflow", workflowSchema);
