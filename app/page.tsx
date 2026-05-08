"use client";

import { useState } from "react";

export default function Home() {
  const [tool, setTool] = useState("");
  const [plan, setPlan] = useState("");
  const [monthlySpend, setMonthlySpend] = useState("");
  const [seats, setSeats] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [useCase, setUseCase] = useState("");

  const handleSubmit = () => {
    alert("Audit Started!");
  };

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      
      {/* Navbar */}
      <nav className="mb-12 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Credex Audit
        </h1>

        <button className="rounded-lg bg-white px-4 py-2 text-black font-medium">
          Dashboard
        </button>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        
        <p className="mb-4 text-sm uppercase tracking-widest text-gray-400">
          AI Spend Optimization
        </p>

        <h1 className="text-5xl font-bold leading-tight">
          Stop Overpaying
          <br />
          For AI Tools
        </h1>

        <p className="mt-6 text-lg text-gray-400">
          Audit your startup’s AI subscriptions and discover savings opportunities instantly.
        </p>
      </section>

      {/* Form */}
      <section className="mx-auto mt-16 max-w-2xl rounded-3xl border border-gray-800 bg-gray-950 p-8">
        
        <h2 className="mb-6 text-2xl font-semibold">
          Run Free Audit
        </h2>

        <div className="grid gap-6">

          {/* Tool */}
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              AI Tool
            </label>

            <select
              value={tool}
              onChange={(e) => setTool(e.target.value)}
              className="w-full rounded-xl border border-gray-700 bg-black px-4 py-3"
            >
              <option value="">Select Tool</option>
              <option>ChatGPT</option>
              <option>Claude</option>
              <option>Cursor</option>
              <option>GitHub Copilot</option>
              <option>Gemini</option>
            </select>
          </div>

          {/* Plan */}
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Current Plan
            </label>

            <input
              type="text"
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              placeholder="Ex: Team / Pro / Enterprise"
              className="w-full rounded-xl border border-gray-700 bg-black px-4 py-3"
            />
          </div>

          {/* Monthly Spend */}
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Monthly Spend ($)
            </label>

            <input
              type="number"
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(e.target.value)}
              placeholder="100"
              className="w-full rounded-xl border border-gray-700 bg-black px-4 py-3"
            />
          </div>

          {/* Seats */}
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Number of Seats
            </label>

            <input
              type="number"
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              placeholder="5"
              className="w-full rounded-xl border border-gray-700 bg-black px-4 py-3"
            />
          </div>

          {/* Team Size */}
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Team Size
            </label>

            <input
              type="number"
              value={teamSize}
              onChange={(e) => setTeamSize(e.target.value)}
              placeholder="10"
              className="w-full rounded-xl border border-gray-700 bg-black px-4 py-3"
            />
          </div>

          {/* Use Case */}
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Primary Use Case
            </label>

            <select
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
              className="w-full rounded-xl border border-gray-700 bg-black px-4 py-3"
            >
              <option value="">Select Use Case</option>
              <option>Coding</option>
              <option>Writing</option>
              <option>Research</option>
              <option>Data Analysis</option>
              <option>Mixed</option>
            </select>
          </div>

          {/* Button */}
          <button
            onClick={handleSubmit}
            className="mt-4 rounded-xl bg-white px-6 py-4 text-lg font-semibold text-black hover:bg-gray-200"
          >
            Run Audit
          </button>

        </div>
      </section>
    </main>
  );
}