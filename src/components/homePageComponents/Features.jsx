/** @format */

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Users,
  Phone,
  Calendar,
  BarChart3,
  Workflow,
  ShieldCheck,
  Link2,
  CheckCircle,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Lead Magic",
    desc: "Easily capture, nurture, and convert your leads without missing a beat.",
  },
  {
    icon: Phone,
    title: "Seamless Communication",
    desc: "Track calls, emails, and notes so your team stays perfectly in sync.",
  },
  {
    icon: Calendar,
    title: "Smart Tasks & Reminders",
    desc: "Never forget a follow-up—stay on top of deadlines effortlessly.",
  },
  {
    icon: BarChart3,
    title: "Insightful Analytics",
    desc: "Visualize your sales and performance in real-time dashboards.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    desc: "Automate repetitive tasks so your team focuses on what matters most.",
  },
  {
    icon: Link2,
    title: "Powerful Integrations",
    desc: "Connect seamlessly with your favorite tools and apps.",
  },
  {
    icon: ShieldCheck,
    title: "Rock-Solid Security",
    desc: "Keep data safe with enterprise-grade, role-based access control.",
  },
  {
    icon: CheckCircle,
    title: "Team Collaboration",
    desc: "Empower your team to work together smarter, faster, and happier.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-12 px-6 bg-linear-to-r from-purple-600 via-blue-500 to-indigo-600"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Tools That Work for You
        </h3>
        <p className="text-zinc-200 max-w-2xl mx-auto text-lg">
          From capturing leads to tracking growth, our features are designed to
          make your CRM experience effortless and human-friendly.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="relative bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6 hover:border-blue-400 hover:scale-105 transition-transform duration-300 shadow-lg overflow-hidden backdrop-blur-md">
                {/* Glow / highlight on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-25 transition bg-linear-to-br from-blue-500 to-purple-500 blur-3xl"></div>

                <CardContent className="relative z-10 p-0">
                  <Icon className="w-10 h-10 text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-zinc-300 text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
