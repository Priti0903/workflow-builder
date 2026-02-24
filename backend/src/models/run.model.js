
import mongoose from "mongoose";

const runSchema = new mongoose.Schema({
  workflowName: String,
  input: String,
  outputs: [String]
}, { timestamps: true });

export default mongoose.model("Run", runSchema);
