import { useEffect, useState } from "react";
import axios from "axios";

export default function Health() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/health")
      .then((res) => setStatus(res.data));
  }, []);

  if (!status) {
    return <div className="text-brown text-xl">Checking system health...</div>;
  }

  const Card = ({ title, value }) => (
    <div className="bg-white rounded-3xl shadow-xl p-12 text-center card-hover">
      <h3 className="text-lg text-lightbrown mb-4">
        {title}
      </h3>

      <div
        className={`text-2xl font-semibold ${
          value ? "text-green-600" : "text-red-600"
        }`}
      >
        {value ? "Operational" : "Down"}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl">

      <h2 className="text-5xl text-brown mb-14">
        System Health Overview
      </h2>

      <div className="grid grid-cols-3 gap-10">
        <Card title="Backend Server" value={status.backend} />
        <Card title="MongoDB Connection" value={status.mongo} />
        <Card title="LLM Reachability" value={status.llm} />
      </div>

    </div>
  );
}