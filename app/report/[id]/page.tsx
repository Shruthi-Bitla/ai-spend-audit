
"use client";

import { useEffect, useState } from "react";

export default function ReportPage() {
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("latestAudit");

    if (saved) {
      setReport(JSON.parse(saved));
    }
  }, []);

  if (!report) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <h1>No report found.</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">

      <section className="mx-auto max-w-3xl">

        <h1 className="mb-8 text-5xl font-bold">
          Shared Audit Report
        </h1>

        <div className="rounded-3xl border border-gray-800 bg-gray-950 p-8">

          <div className="mb-6">
            <p className="text-sm text-gray-400">
              Tool
            </p>

            <h2 className="text-2xl font-semibold">
              {report.tool}
            </h2>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-400">
              Recommendation
            </p>

            <h2 className="text-2xl font-semibold">
              {report.recommendation}
            </h2>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-400">
              AI Summary
            </p>

            <p className="mt-2 text-lg leading-relaxed text-gray-300">
              {report.summary}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-green-700 p-6">
              <p className="text-sm text-gray-400">
                Monthly Savings
              </p>

              <h3 className="mt-2 text-4xl font-bold text-green-400">
                ${report.monthlySavings}
              </h3>
            </div>

            <div className="rounded-2xl border border-green-700 p-6">
              <p className="text-sm text-gray-400">
                Annual Savings
              </p>

              <h3 className="mt-2 text-4xl font-bold text-green-400">
                ${report.annualSavings}
              </h3>
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}