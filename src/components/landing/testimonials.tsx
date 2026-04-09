"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "ProjectHub transformed how our department manages capstone projects. What used to take our faculty days of spreadsheet wrangling now happens automatically. The AI-powered insights helped us identify struggling teams weeks earlier than before, and our project completion rates improved by 23% in the first semester alone.",
    name: "Dr. Sarah Chen",
    role: "Professor of Computer Science",
    institution: "Stanford University",
    avatar: "SC",
    rating: 5,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    quote:
      "As a student, managing group projects used to be chaotic — lost files, missed deadlines, and unclear feedback. ProjectHub gave our team a single place to collaborate, track progress, and get structured feedback from our advisor. It genuinely felt like using a professional tool, not a clunky university system.",
    name: "Marcus Rodriguez",
    role: "Senior Undergraduate Student",
    institution: "MIT",
    avatar: "MR",
    rating: 5,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    quote:
      "We evaluated seven different platforms before choosing ProjectHub for our institution. The role-based access control, audit trails, and institutional analytics were exactly what our compliance team needed. Deployment was seamless, and adoption across 12 departments exceeded our expectations within the first month.",
    name: "Dr. James Okafor",
    role: "Dean of Academic Affairs",
    institution: "University of Toronto",
    avatar: "JO",
    rating: 5,
    gradient: "from-emerald-500 to-teal-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-500/20 bg-pink-500/10 mb-6">
            <span className="text-xs sm:text-sm font-medium text-pink-300">
              Trusted by Educators
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 sm:mb-5">
            Loved by students
            <br />
            <span className="gradient-text">and faculty worldwide</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-lg text-white/40 leading-relaxed">
            Join hundreds of institutions that have transformed their academic
            project management with ProjectHub.
          </p>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={itemVariants}
              className="group relative rounded-2xl p-6 sm:p-8 glass-card"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-white/5 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-sm text-white/50 leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center shadow-lg`}
                >
                  <span className="text-xs font-bold text-white">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-white/30">
                    {testimonial.role}
                  </div>
                  <div className="text-[11px] text-white/20 mt-0.5">
                    {testimonial.institution}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Logos / social proof bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-14 sm:mt-20 text-center"
        >
          <p className="text-xs text-white/20 mb-6 uppercase tracking-widest font-medium">
            Trusted by leading institutions
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 opacity-30">
            {[
              "Stanford",
              "MIT",
              "Harvard",
              "Oxford",
              "Cambridge",
              "ETH Zurich",
            ].map((name) => (
              <div
                key={name}
                className="text-sm sm:text-base font-semibold text-white/60 tracking-wide"
              >
                {name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
