import Link from "next/link";
import {
  Zap,
  Camera,
  Send,
  Clock,
  TrendingUp,
  Shield,
  ArrowRight,
  CheckCircle,
  Star,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* ─── Navbar ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-teal rounded-[var(--radius-sm)] flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="text-base font-bold text-charcoal">
              AI Estimator
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#features" className="hover:text-teal transition-colors">
              Features
            </a>
            <a
              href="#how-it-works"
              className="hover:text-teal transition-colors"
            >
              How It Works
            </a>
            <a
              href="#testimonials"
              className="hover:text-teal transition-colors"
            >
              Testimonials
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-charcoal hover:text-teal transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center h-9 px-5 text-sm font-semibold text-white bg-teal hover:bg-teal-dark rounded-[var(--radius-sm)] transition-colors"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </header>

      {/* ─── Hero Section ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-white to-orange-50 -z-10" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-teal/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-6xl mx-auto px-6 pt-20 pb-28 md:pt-28 md:pb-36">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-teal-light text-teal text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <Zap className="h-3.5 w-3.5" />
              AI-Powered Estimating for Service Businesses
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-[1.15] tracking-tight">
              Create Professional Estimates in{" "}
              <span className="relative">
                <span className="text-teal">90 Seconds</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <path
                    d="M2 8C50 3 100 2 150 4C200 6 250 3 298 7"
                    stroke="#0D7377"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeOpacity="0.3"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-500 mt-6 max-w-2xl mx-auto leading-relaxed">
              Snap a photo, let AI do the math, and send a polished estimate
              your customer can approve on the spot. Stop losing jobs to slow
              quotes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 h-12 px-8 text-base font-semibold text-white bg-teal hover:bg-teal-dark rounded-[var(--radius-sm)] transition-all duration-200 shadow-lg shadow-teal/20 hover:shadow-xl hover:shadow-teal/30 hover:-translate-y-0.5"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 h-12 px-8 text-base font-semibold text-charcoal bg-white border border-gray-300 hover:bg-gray-50 rounded-[var(--radius-sm)] transition-colors"
              >
                Sign In to Dashboard
              </Link>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-success" />
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-success" />
                14-day free trial
              </span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-16 max-w-4xl mx-auto relative">
            <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
              {/* Mock browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-white border border-gray-200 rounded-md px-4 py-1 text-xs text-gray-400 w-72 text-center">
                    app.aiestimator.com/dashboard
                  </div>
                </div>
              </div>
              {/* Mock dashboard content */}
              <div className="p-6 md:p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: "Estimates", value: "24", trend: "+12%" },
                    { label: "Avg Time", value: "2m 15s", trend: "-30%" },
                    { label: "Acceptance", value: "68%", trend: "+5%" },
                    { label: "Revenue", value: "$12.4K", trend: "+18%" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-100"
                    >
                      <p className="text-xs text-gray-400 uppercase tracking-wide">
                        {stat.label}
                      </p>
                      <p className="text-xl font-bold text-charcoal mt-1">
                        {stat.value}
                      </p>
                      <p className="text-xs text-success font-medium mt-0.5">
                        ↑ {stat.trend}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  {["Mike Johnson", "Sarah Williams", "Robert Brown"].map(
                    (name, i) => (
                      <div
                        key={name}
                        className="flex items-center justify-between py-3 px-4 rounded-lg bg-gray-50/50 border border-gray-100"
                      >
                        <span className="text-sm font-medium text-charcoal">
                          {name}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-500">
                            {["$2,869", "$1,200", "$3,660"][i]}
                          </span>
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                              i === 0
                                ? "bg-success-light text-success"
                                : i === 1
                                  ? "bg-info-light text-info"
                                  : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {["Approved", "Sent", "Draft"][i]}
                          </span>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-t from-teal/5 to-transparent rounded-2xl -z-10 blur-2xl" />
          </div>
        </div>
      </section>

      {/* ─── Features Section ──────────────────────────────────────── */}
      <section id="features" className="py-24 bg-offwhite">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">
              Everything You Need to Win More Jobs
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              From photo to paid — AI Estimator handles the heavy lifting so you
              can focus on the work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Camera className="h-6 w-6" />,
                title: "Photo-Based Estimates",
                desc: "Snap a photo of the job site. Our AI analyzes it and generates accurate line items in seconds.",
                color: "bg-teal-light text-teal",
              },
              {
                icon: <Zap className="h-6 w-6" />,
                title: "AI-Powered Pricing",
                desc: "Machine learning trained on thousands of real jobs ensures your pricing is competitive and fair.",
                color: "bg-orange-light text-orange",
              },
              {
                icon: <Send className="h-6 w-6" />,
                title: "One-Click Delivery",
                desc: "Send professional estimates via email or SMS. Customers can approve with a single tap.",
                color: "bg-info-light text-info",
              },
              {
                icon: <Clock className="h-6 w-6" />,
                title: "90-Second Turnaround",
                desc: "No more hours on spreadsheets. Go from job site visit to sent estimate in under 2 minutes.",
                color: "bg-success-light text-success",
              },
              {
                icon: <TrendingUp className="h-6 w-6" />,
                title: "Track & Convert",
                desc: "Real-time notifications when estimates are opened. See your acceptance rate climb.",
                color: "bg-warning-light text-warning",
              },
              {
                icon: <Shield className="h-6 w-6" />,
                title: "Professional Templates",
                desc: "Branded estimates that make your business look as professional as the big guys.",
                color: "bg-teal-light text-teal-dark",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs hover:shadow-md hover:border-gray-300 transition-all duration-300 group"
              >
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-charcoal mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ──────────────────────────────────────────── */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">
              Three Steps. That&apos;s It.
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Getting professional estimates has never been this fast.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-[16.5%] right-[16.5%] h-0.5 bg-gradient-to-r from-teal via-orange to-teal" />

            {[
              {
                step: "01",
                title: "Upload Photos",
                desc: "Take photos at the job site and upload them to AI Estimator. Add customer info and job details.",
                gradient: "from-teal to-teal-dark",
              },
              {
                step: "02",
                title: "AI Generates Estimate",
                desc: "Our AI analyzes your photos, calculates materials and labor, and builds a detailed line-item estimate.",
                gradient: "from-orange to-orange-dark",
              },
              {
                step: "03",
                title: "Send & Get Approved",
                desc: "Review the estimate, customize if needed, and send it. Your customer approves with one click.",
                gradient: "from-teal to-teal-dark",
              },
            ].map((item) => (
              <div key={item.step} className="text-center relative">
                <div
                  className={`w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-6 relative z-10`}
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ──────────────────────────────────────────── */}
      <section id="testimonials" className="py-24 bg-offwhite">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">
              Loved by Service Pros
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Join thousands of contractors who send faster estimates and win
              more jobs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Marcus Rivera",
                role: "Rivera Landscaping",
                quote:
                  "I used to spend an hour per estimate. Now I send them from the job site in under 2 minutes. My close rate went up 40%.",
              },
              {
                name: "Jessica Chen",
                role: "JC Painting Co.",
                quote:
                  "The photo-based estimates are a game changer. Customers are impressed and I look way more professional than my competition.",
              },
              {
                name: "David Okafor",
                role: "Okafor Roofing",
                quote:
                  "Paid for itself in the first week. I won 3 jobs I would have lost because I got the estimate out first.",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-warning text-warning"
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal to-teal-dark flex items-center justify-center text-white text-sm font-bold">
                    {t.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ───────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-br from-teal to-teal-dark rounded-2xl p-10 md:p-16 text-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <h2 className="text-3xl md:text-4xl font-bold text-white relative z-10">
              Ready to Win More Jobs?
            </h2>
            <p className="text-teal-100 mt-4 max-w-lg mx-auto relative z-10">
              Join thousands of service professionals who are closing more deals
              with faster, smarter estimates.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 h-12 px-8 mt-8 text-base font-semibold text-teal bg-white hover:bg-gray-50 rounded-[var(--radius-sm)] transition-colors relative z-10 shadow-lg"
            >
              Start Your Free Trial
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Footer ────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-200 py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-teal rounded-[var(--radius-sm)] flex items-center justify-center">
                <span className="text-white font-bold text-xs">AI</span>
              </div>
              <span className="text-sm font-bold text-charcoal">
                AI Estimator
              </span>
            </div>
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} AI Estimator. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
