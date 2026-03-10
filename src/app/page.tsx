"use client";
import { useState } from "react";

export default function Home() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analyzeCode = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Failed to analyze", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <header className="border-b border-slate-800 pb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Code-Doc AI Agent
          </h1>
          <p className="text-slate-400 mt-2">Built for high-speed architectural analysis.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Input Side */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Input Source Code</h2>
            <textarea
              className="w-full h-[400px] bg-slate-900 border border-slate-700 rounded-lg p-4 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Paste your code here (Java, Python, JS...)"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button
              onClick={analyzeCode}
              disabled={loading || !code}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 rounded-md font-bold transition-colors"
            >
              {loading ? "Agent Thinking..." : "Run Analysis"}
            </button>
          </div>

          {/* Results Side */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Agent Output</h2>
            {result ? (
              <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 space-y-6">
                <div>
                  <h3 className="text-blue-400 text-sm font-bold uppercase">Complexity</h3>
                  <p className="text-2xl font-mono">{result.complexity}</p>
                </div>
                <div>
                  <h3 className="text-emerald-400 text-sm font-bold uppercase">Explanation</h3>
                  <p className="text-slate-300">{result.explanation}</p>
                </div>
                <div>
                  <h3 className="text-red-400 text-sm font-bold uppercase">Potential Bugs</h3>
                  <ul className="list-disc list-inside text-slate-300 space-y-1">
                    {Array.isArray(result.bugs) ? (
      result.bugs.map((bug: string, i: number) => (
        <li key={i}>{bug}</li>
      ))
    ) : (
      <li>{result.bugs || "No bugs detected."}</li>
    )}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="h-[400px] border-2 border-dashed border-slate-800 rounded-lg flex items-center justify-center text-slate-600">
                Awaiting input...
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}