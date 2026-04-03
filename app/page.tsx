"use client";
import {useState} from "react";

export default function HomePage() {
  const [formData, setFormData] = useState<Record<string,string>>({});
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const r = await fetch("/api/generate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(formData),
      });
      const d = await r.json();
      setOutput(d.result || "No output.");
    } catch {
      setOutput("Error generating output.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    ["company_stage","Company Stage"],
    ["investor_type","Investor Type"],
    ["update_frequency","Update Frequency"],
    ["last_month_metrics","Last Month Key Metrics"],
    ["upcoming_milestones","Upcoming Milestones"],
    ["fundraising_status","Fundraising Status"],
    ["team_changes","Team Changes"],
  ];

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-gray-200 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-pink-400 mb-3">AI Investor Update Template Generator</h1>
          <p className="text-gray-400">Fill in the form below to generate investor update content.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 mb-8">
          {fields.map(([fn,fl]) => (
            <div key={fn}>
              <label className="block text-sm font-medium text-gray-300 mb-1">{fl}</label>
              <input
                type="text"
                className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-pink-500 placeholder-gray-600 text-sm"
                value={formData[fn] ?? ""}
                onChange={e => setFormData(p => ({...p, [fn]: e.target.value}))}
                required
              />
            </div>
          ))}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Output"}
          </button>
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 whitespace-pre-wrap text-sm leading-relaxed text-gray-300">
            {output}
          </div>
        )}
      </div>
    </div>
  );
}
