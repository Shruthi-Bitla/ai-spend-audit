"use client";

import { useEffect, useState } from "react";
import { runAudit } from "./lib/auditEngine";
import { generateSummary } from "./lib/generateSummary";

const toolPlans: Record<string, string[]> = {
  ChatGPT: ["Plus", "Team", "Enterprise"],
  Claude: ["Pro", "Team", "Max"],
  Cursor: ["Pro", "Business", "Enterprise"],
  "GitHub Copilot": ["Individual", "Business", "Enterprise"],
  Gemini: ["Pro", "Ultra"],
};

export default function Home() {
  const [tool, setTool] = useState("");
  const [plan, setPlan] = useState("");
  const [monthlySpend, setMonthlySpend] = useState("");
  const [seats, setSeats] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [useCase, setUseCase] = useState("");

  const [auditResult, setAuditResult] = useState<{
    recommendation: string;
    monthlySavings: number;
    annualSavings: number;
    summary: string;
  } | null>(null);

  // Load saved form data
  useEffect(() => {
    const savedData = localStorage.getItem("auditForm");

    if (savedData) {
      const parsed = JSON.parse(savedData);

      setTool(parsed.tool || "");
      setPlan(parsed.plan || "");
      setMonthlySpend(parsed.monthlySpend || "");
      setSeats(parsed.seats || "");
      setTeamSize(parsed.teamSize || "");
      setUseCase(parsed.useCase || "");
    }
  }, []);

  // Save form data automatically
  useEffect(() => {
    localStorage.setItem(
      "auditForm",
      JSON.stringify({
        tool,
        plan,
        monthlySpend,
        seats,
        teamSize,
        useCase,
      })
    );
  }, [tool, plan, monthlySpend, seats, teamSize, useCase]);

  const handleSubmit = () => {
    const result = runAudit(
      tool,
      plan,
      Number(monthlySpend),
      Number(seats),
      Number(teamSize)
    );

    const summary = generateSummary(
      tool,
      result.recommendation,
      result.monthlySavings,
      result.annualSavings
    );

    const reportData = {
      tool,
      recommendation: result.recommendation,
      monthlySavings: result.monthlySavings,
      annualSavings: result.annualSavings,
      summary,
    };

    localStorage.setItem(
      "latestAudit",
      JSON.stringify(reportData)
    );

    setAuditResult({
      ...result,
      summary,
    });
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
              onChange={(e) => {
                setTool(e.target.value);
                setPlan("");
              }}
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

            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="w-full rounded-xl border border-gray-700 bg-black px-4 py-3"
            >
              <option value="">Select Plan</option>

              {tool &&
                toolPlans[tool]?.map((planOption) => (
                  <option key={planOption}>
                    {planOption}
                  </option>
                ))}
            </select>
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

      {/* Results */}
      {auditResult && (
        <section className="mx-auto mt-10 max-w-2xl rounded-3xl border border-green-800 bg-green-950 p-8">

          <h2 className="mb-6 text-3xl font-bold text-green-400">
            Audit Results
          </h2>

          <div className="grid gap-6">

            {/* Recommendation */}
            <div className="rounded-2xl border border-green-700 p-6">
              <p className="text-sm text-gray-400">
                Recommendation
              </p>

              <h3 className="mt-2 text-2xl font-semibold">
                {auditResult.recommendation}
              </h3>
            </div>

            {/* AI Summary */}
            <div className="rounded-2xl border border-blue-700 bg-blue-950 p-6">
              <p className="mb-2 text-sm text-blue-300">
                AI-Generated Summary
              </p>

              <p className="text-lg leading-relaxed text-gray-200">
                {auditResult.summary}
              </p>
            </div>

            {/* Savings */}
            <div className="grid gap-6 md:grid-cols-2">

              <div className="rounded-2xl border border-green-700 p-6">
                <p className="text-sm text-gray-400">
                  Monthly Savings
                </p>

                <h3 className="mt-2 text-4xl font-bold text-green-400">
                  ${auditResult.monthlySavings}
                </h3>
              </div>

              <div className="rounded-2xl border border-green-700 p-6">
                <p className="text-sm text-gray-400">
                  Annual Savings
                </p>

                <h3 className="mt-2 text-4xl font-bold text-green-400">
                  ${auditResult.annualSavings}
                </h3>
              </div>

            </div>

            {/* Shareable Report Button */}
            <a
              href="/report/1"
              className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
            >
              Open Shareable Report
            </a>

          </div>
        </section>
      )}

    </main>
  );
}