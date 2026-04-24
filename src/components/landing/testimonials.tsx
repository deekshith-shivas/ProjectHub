"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Arvind Kumar",
    role: "Department Head",
    dept: "Information Technology",
    text: "ProjectHub has revolutionized our internal review process. We've seen a 40% increase in on-time submissions and significantly better project documentation quality.",
    stars: 5,
    avatar: "AK"
  },
  {
    name: "Sneha Reddy",
    role: "Final Year Student",
    dept: "BCA Studies",
    text: "The AI feedback and version control features gave me the confidence to push my project to the next level. Getting direct feedback from faculty in one place is a game-changer.",
    stars: 5,
    avatar: "SR"
  },
  {
    name: "Prof. Meera Iyer",
    role: "Project Coordinator",
    dept: "Computer Science",
    text: "The institutional analytics provide exactly the kind of visibility we needed. Managing 200+ projects during graduation season is now effortless.",
    stars: 5,
    avatar: "MI"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Trusted by the <br />
            <span className="text-blue-600">Academic Community</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-slate-50 p-10 rounded-[40px] border-l-8 border-l-blue-600 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(item.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-blue-600 text-blue-600" />
                ))}
              </div>

              <div className="relative">
                <Quote className="absolute -top-4 -left-4 w-12 h-12 text-blue-600/10 -z-0" />
                <p className="text-lg text-slate-700 font-medium leading-relaxed mb-8 relative z-10 italic">
                  "{item.text}"
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-blue-600/20">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{item.name}</h4>
                  <p className="text-xs font-black text-blue-600 uppercase tracking-widest leading-none mt-1">
                    {item.role} • {item.dept}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
