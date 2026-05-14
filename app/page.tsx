import Link from "next/link"

export default function IntelliwisWebsite() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Intelliwis</h1>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-slate-500 transition">Home</a>
            <a href="#services" className="hover:text-slate-500 transition">Services</a>
            <a href="#about" className="hover:text-slate-500 transition">About Us</a>
            <a href="#contact" className="hover:text-slate-500 transition">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="border border-slate-300 px-5 py-2 rounded-xl text-sm hover:bg-slate-100 transition">
              Login
            </button>

            <button className="bg-slate-900 text-white px-5 py-2 rounded-xl text-sm hover:opacity-90 transition">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="px-6 py-28 border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-4 py-2 rounded-full border border-slate-300 text-sm mb-6 bg-white shadow-sm">
              Research • Strategy • Intelligence
            </div>

            <h1 className="text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              Build Smarter Business Decisions.
            </h1>

            <p className="text-xl text-slate-600 mt-8 leading-relaxed max-w-2xl">
              Intelliwis helps startups, consultants, and businesses transform research,
              data, and strategy into executive-level communication and business intelligence.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="#services"
                className="bg-slate-900 text-white px-7 py-4 rounded-2xl text-sm font-medium hover:opacity-90 transition"
              >
                Explore Services
              </a>

              <a
                href="#about"
                className="border border-slate-300 px-7 py-4 rounded-2xl text-sm font-medium hover:bg-slate-100 transition"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200 h-64 hover:-translate-y-1 transition">
              <h3 className="font-semibold text-xl">Market Research</h3>
              <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                Industry analysis, competitor benchmarking, and market sizing reports.
              </p>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-md h-64 hover:-translate-y-1 transition">
              <h3 className="font-semibold text-xl">Executive Presentations</h3>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                Investor decks, consulting presentations, and strategic storytelling.
              </p>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-md h-64 hover:-translate-y-1 transition">
              <h3 className="font-semibold text-xl">Dashboards</h3>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                KPI tracking, analytics visualization, and executive reporting systems.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200 h-64 hover:-translate-y-1 transition">
              <h3 className="font-semibold text-xl">Business Intelligence</h3>
              <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                Turning complex business data into strategic insights and clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <p className="uppercase tracking-[0.3em] text-sm text-slate-500 mb-4">
              Services
            </p>

            <h2 className="text-5xl font-bold">
              Consulting-Style Business Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {[
              {
                title: "Pitch Decks",
                desc: "Professional investor presentations and startup storytelling."
              },
              {
                title: "Market Research",
                desc: "Research-backed reports and competitor intelligence."
              },
              {
                title: "Dashboards",
                desc: "Executive dashboards and KPI reporting systems."
              },
              {
                title: "Business Reports",
                desc: "Strategic business reports and consulting deliverables."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition"
              >
                <h3 className="text-2xl font-semibold mb-5">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  {item.desc}
                </p>

                <button className="mt-8 text-sm font-medium underline underline-offset-4 hover:text-slate-500 transition">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-slate-500 mb-4">
              About Us
            </p>

            <h2 className="text-5xl font-bold leading-tight">
              A modern consulting-style business built for clarity and execution.
            </h2>
          </div>

          <div className="space-y-8 text-slate-600 text-lg leading-relaxed">
            <p>
              Intelliwis helps businesses communicate ideas, insights, research,
              and strategy through professional business deliverables.
            </p>

            <p>
              Our approach combines analytical thinking, structured storytelling,
              research-backed insights, and executive communication.
            </p>

            <p>
              Operating through a flexible expert network, Intelliwis delivers scalable,
              consulting-grade execution while maintaining agility and efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 py-24 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-sm text-slate-400 mb-4">
              Process
            </p>

            <h2 className="text-5xl font-bold">
              How We Work
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              "Requirement Understanding",
              "Research & Analysis",
              "Structured Development",
              "Quality Review & Delivery"
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-white text-slate-900 flex items-center justify-center mx-auto mb-6 font-bold text-lg">
                  {index + 1}
                </div>

                <h3 className="font-semibold text-lg leading-snug">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-slate-500 mb-4">
            Contact
          </p>

          <h2 className="text-5xl font-bold leading-tight">
            Let’s Build Something Strategic.
          </h2>

          <p className="text-slate-600 text-lg mt-6 leading-relaxed">
            From presentations and dashboards to market intelligence and business reports,
            Intelliwis helps businesses communicate with clarity and professionalism.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl hover:opacity-90 transition">
              contact@intelliwis.com
            </button>

            <button className="border border-slate-300 px-8 py-4 rounded-2xl hover:bg-slate-100 transition">
              LinkedIn
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-2xl">Intelliwis</h3>
            <p className="text-slate-500 text-sm mt-1">
              Research • Strategy • Intelligence
            </p>
          </div>

          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#home" className="hover:text-slate-900 transition">Home</a>
            <a href="#services" className="hover:text-slate-900 transition">Services</a>
            <a href="#about" className="hover:text-slate-900 transition">About</a>
            <a href="#contact" className="hover:text-slate-900 transition">Contact</a>
          </div>

          <div className="text-sm text-slate-500">
            © 2026 Intelliwis. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
