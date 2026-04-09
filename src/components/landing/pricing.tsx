"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Student",
    subtitle: "Perfect for individual students",
    price: "Free",
    pricePeriod: "forever",
    description: "Everything students need to manage academic projects and collaborate with teammates effectively.",
    gradient: "from-violet-500/20 to-purple-500/20",
    borderColor: "border-violet-500/20",
    ctaGradient: "from-violet-600 to-purple-600",
    ctaShadow: "shadow-violet-500/25",
    popular: false,
    features: [
      "Up to 5 active projects",
      "Team collaboration (up to 8 members)",
      "Basic project tracking & Kanban boards",
      "File sharing & document storage (5GB)",
      "Faculty feedback & review access",
      "Mobile app access",
      "Community support",
    ],
  },
  {
    name: "Institution",
    subtitle: "For universities and departments",
    price: "$4",
    pricePeriod: "per user / month",
    description: "Full-featured platform for institutions that need complete control, analytics, and enterprise-grade security.",
    gradient: "from-cyan-500/20 to-blue-500/20",
    borderColor: "border-cyan-500/30",
    ctaGradient: "from-cyan-500 to-blue-600",
    ctaShadow: "shadow-cyan-500/25",
    popular: true,
    features: [
      "Unlimited projects & teams",
      "AI-powered insights & recommendations",
      "Advanced analytics & custom dashboards",
      "Unlimited storage & file versioning",
      "Role-based access control (RBAC)",
      "SSO / LDAP integration",
      "API access & webhooks",
      "Priority support & onboarding",
      "Custom branding & white-label option",
      "SOC 2 compliance & audit logs",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/5 rounded-full blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/10 mb-6">
            <span className="text-xs sm:text-sm font-medium text-cyan-300">
              Simple Pricing
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 sm:mb-5">
            Start free, scale
            <br />
            <span className="gradient-text">when you&apos;re ready</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-lg text-white/40 leading-relaxed">
            No hidden fees, no long-term contracts. Get started with our
            generous free plan and upgrade only when your institution needs more.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              className={`relative rounded-2xl p-6 sm:p-8 glass-card ${
                plan.popular ? "ring-1 ring-cyan-500/30" : ""
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-xs font-semibold text-white shadow-lg shadow-cyan-500/25">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                </div>
                <p className="text-xs text-white/30 mb-4">{plan.subtitle}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-bold text-white">
                    {plan.price}
                  </span>
                  {plan.pricePeriod !== "forever" && (
                    <span className="text-sm text-white/30 ml-1">
                      / {plan.pricePeriod}
                    </span>
                  )}
                  {plan.pricePeriod === "forever" && (
                    <span className="text-sm text-white/30 ml-1">forever</span>
                  )}
                </div>
                <p className="text-sm text-white/35 mt-2">{plan.description}</p>
              </div>

              {/* CTA */}
              <a
                href={plan.price === "Free" ? "/signup" : "/login"}
                className={`group relative flex items-center justify-center gap-2 w-full py-3 px-6 text-sm font-semibold text-white rounded-xl bg-gradient-to-r ${plan.ctaGradient} shadow-lg ${plan.ctaShadow} transition-all hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] mb-6`}
              >
                {plan.price === "Free" ? "Get Started Free" : "Contact Sales"}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              {/* Features */}
              <div className="space-y-3">
                <p className="text-xs font-medium text-white/50 uppercase tracking-wider">
                  What&apos;s included
                </p>
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="text-sm text-white/45">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
