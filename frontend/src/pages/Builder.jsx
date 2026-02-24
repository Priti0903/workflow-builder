import { useState } from "react";
import axios from "axios";

const STEPS = [
  { key: "clean", title: "Clean Text", desc: "Refine grammar and remove noise." },
  { key: "summarize", title: "Summarize", desc: "Condense into 5 key lines." },
  { key: "keypoints", title: "Key Points", desc: "Extract actionable insights." },
  { key: "tag", title: "Tag Category", desc: "Classify content intelligently." },
];

export default function Builder() {
  const [name, setName] = useState("");
  const [steps, setSteps] = useState([]);

  const toggleStep = (step) => {
    if (steps.includes(step)) {
      setSteps(steps.filter((s) => s !== step));
    } else if (steps.length < 4) {
      setSteps([...steps, step]);
    }
  };

  const saveWorkflow = async () => {
    if (!name) return alert("Enter workflow name");
    if (steps.length < 2) return alert("Select at least 2 steps");

    await axios.post("http://localhost:5000/api/workflows", {
      name,
      steps,
    });

    alert("Workflow Saved Successfully");
    setName("");
    setSteps([]);
  };

  return (
    <div className="max-w-6xl">

      <h2 className="text-5xl text-brown mb-4 leading-tight">
        Design Your <span className="text-gold">AI Workflow</span>
      </h2>

      <p className="text-lightbrown mb-12 text-lg">
        Craft an intelligent pipeline with elegance and precision.
      </p>

      <input
        className="w-full p-5 text-lg rounded-2xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-gold outline-none mb-12"
        placeholder="Enter Workflow Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-10 mb-14">
        {STEPS.map((step) => (
          <div
            key={step.key}
            onClick={() => toggleStep(step.key)}
            className={`card-hover p-10 rounded-3xl cursor-pointer border
              ${
                steps.includes(step.key)
                  ? "bg-gold text-white shadow-2xl"
                  : "bg-white shadow-md"
              }`}
          >
            <h3 className="text-xl font-semibold mb-3">
              {step.title}
            </h3>
            <p className="text-sm opacity-80">
              {step.desc}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={saveWorkflow}
        className="px-12 py-4 bg-gold text-white rounded-full text-lg font-semibold shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
      >
        Save Workflow
      </button>

    </div>
  );
}