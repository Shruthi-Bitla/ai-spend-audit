export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold">Credex Audit</h1>

        <button className="rounded-lg bg-white px-4 py-2 text-black font-medium hover:bg-gray-200">
          Start Audit
        </button>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        
        <p className="mb-4 rounded-full border border-gray-700 px-4 py-2 text-sm text-gray-300">
          Save money on AI subscriptions
        </p>

        <h1 className="max-w-4xl text-6xl font-bold leading-tight">
          Stop Overpaying
          <br />
          For AI Tools
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-400">
          Audit your ChatGPT, Claude, Cursor, Copilot, and Gemini spending instantly.
          Discover hidden savings opportunities for your startup team.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-white px-6 py-3 text-black font-semibold hover:bg-gray-200">
            Run Free Audit
          </button>

          <button className="rounded-xl border border-gray-700 px-6 py-3 hover:bg-gray-900">
            View Demo
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="grid gap-6 px-8 pb-24 md:grid-cols-3">
        
        <div className="rounded-2xl border border-gray-800 p-6">
          <h3 className="text-xl font-semibold">
            Instant Savings Analysis
          </h3>

          <p className="mt-3 text-gray-400">
            Identify wasted AI subscription spend in seconds.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-800 p-6">
          <h3 className="text-xl font-semibold">
            Smart Recommendations
          </h3>

          <p className="mt-3 text-gray-400">
            Get cheaper alternatives and downgrade suggestions.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-800 p-6">
          <h3 className="text-xl font-semibold">
            Shareable Reports
          </h3>

          <p className="mt-3 text-gray-400">
            Generate public audit reports with beautiful previews.
          </p>
        </div>

      </section>
    </main>
  );
}