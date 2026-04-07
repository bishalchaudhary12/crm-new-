/** @format */

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Pushparaj Shah",
      role: "Marketing Manager",
      feedback:
        "CRMPro transformed our lead management. Our sales team is now more efficient than ever!",
    },
    {
      name: "Anuj chaudhary",
      role: "CEO, Beta Corp",
      feedback:
        "The dashboard is clean and intuitive. Tracking KPIs has never been easier.",
    },
    {
      name: "Anil Kumar",
      role: "Product Owner",
      feedback:
        "Automating our workflows saved hours of manual work every week. Highly recommend!",
    },
  ];

  return (
    <section className="py-24 px-6 bg-linear-to-b from-black/90 via-gray-900/90 to-black/90">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-4xl md:text-5xl font-extrabold mb-16 text-white">
          What Our Clients Say
        </h3>

        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:bg-white/10 transition-all duration-300"
            >
              {/* Quote icon in background */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-blue-400 opacity-20" />

              <p className="text-zinc-300 mb-6 text-lg leading-relaxed">
                “{t.feedback}”
              </p>

              <div>
                <h4 className="text-white font-semibold text-lg">{t.name}</h4>
                <p className="text-zinc-400 text-sm">{t.role}</p>
              </div>

              {/* subtle glow on hover */}
              <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}