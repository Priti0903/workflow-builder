import { useState, useEffect } from "react";
import axios from "axios";

export default function Run() {
  const [workflows, setWorkflows] = useState([]);
  const [selected, setSelected] = useState("");
  const [input, setInput] = useState("");
  const [outputs, setOutputs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/workflows")
      .then((res) => setWorkflows(res.data));
  }, []);

  const execute = async () => {
    if (!selected) return alert("Select workflow");
    if (!input) return alert("Enter text");

    setLoading(true);
    setOutputs([]);

    const res = await axios.post(
      "http://localhost:5000/api/run",
      { workflowId: selected, input }
    );

    setOutputs(res.data.outputs);
    setLoading(false);
  };

  return (
    <div className="max-w-6xl">

      <h2 className="text-5xl text-brown mb-12">
        Execute Your Workflow
      </h2>

      <div className="bg-white rounded-3xl shadow-2xl p-14 mb-14 border border-gray-100">

        {/* Select */}
        <select
          className="w-full p-4 rounded-xl border border-gray-300 mb-8 focus:ring-2 focus:ring-gold outline-none bg-white"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          <option value="">Select Workflow</option>
          {workflows.map((w) => (
            <option key={w._id} value={w._id}>
              {w.name}
            </option>
          ))}
        </select>

        {/* Textarea */}
        <textarea
          rows="6"
          className="w-full p-6 rounded-xl border border-gray-300 mb-10 focus:ring-2 focus:ring-gold outline-none resize-none bg-white"
          placeholder="Paste content here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        {/* BUTTON FIX */}
        <div className="flex justify-start">
          <button
  onClick={execute}
  className="px-14 py-4 bg-gold text-brown rounded-full text-lg font-semibold shadow-2xl hover:bg-[#b8964e] hover:scale-105 transition-all duration-300 border border-[#b8964e]"
>
  {loading ? "Processing..." : "Run Pipeline"}
</button>
        </div>

      </div>

      {/* Outputs */}
      {outputs.length > 0 && (
        <div className="space-y-8">
          {outputs.map((output, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-12 border border-gray-100"
            >
              <h4 className="text-xl text-brown mb-4">
                Step {index + 1} Output
              </h4>
              <pre className="whitespace-pre-wrap text-lightbrown text-sm leading-relaxed">
                {output}
              </pre>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}