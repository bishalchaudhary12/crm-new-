import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { useEffect } from "react";

function CursorGlow() {
  useEffect(() => {
    const glow = document.createElement("div");
    glow.style.position = "fixed";
    glow.style.width = "200px";
    glow.style.height = "200px";
    glow.style.borderRadius = "50%";
    glow.style.pointerEvents = "none";
    glow.style.background =
      "radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 70%)";
    glow.style.zIndex = "9999";
    document.body.appendChild(glow);

    const move = (e) => {
      glow.style.left = e.clientX - 100 + "px";
      glow.style.top = e.clientY - 100 + "px";
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return null;
}

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center bg-black overflow-hidden">

      {/* Cursor Glow */}
      <CursorGlow />

      {/* 🌌 Animated Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-r from-purple-600 via-blue-500 to-indigo-600 bg[length:200%_200%] animate-[gradientMove_10s_ease_infinite]" />

      {/* 🌌 Particles */}
      <Particles
        className="absolute inset-0"
        options={{
          particles: {
            number: { value: 40 },
            size: { value: 2 },
            move: { speed: 0.6 },
            opacity: { value: 0.2 },
          },
        }}
      />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>
          <span className="px-4 py-1 text-sm bg-white/10 backdrop-blur-md border border-white/20 rounded-full inline-block mb-4">
            🚀 Smart CRM Platform
          </span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Build Better Relationships <br />
            With{" "}
            <span className="bg-linear-to-r from-purple-300 to-blue-300 text-transparent bg-clip-text">
              Smart CRM
            </span>
          </h1>

          <p className="text-gray-200 mb-8 text-lg">
            Manage leads, track customers, and grow your business with a powerful and modern CRM solution.
          </p>

          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:scale-105 transition">
              Get Started
            </button>

            <button className="px-6 py-3 rounded-xl border border-white/30 backdrop-blur-md hover:bg-white/10 transition">
              Live Demo
            </button>
          </div>
        </div>

        {/* RIGHT (Animated Dashboard) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl"
          >
            <div className="space-y-4">
              <div className="flex justify-between">
                <div className="w-24 h-5 bg-white/20 rounded"></div>
                <div className="w-16 h-5 bg-purple-400 rounded"></div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="h-20 bg-blue-400/30 rounded-lg"></div>
                <div className="h-20 bg-purple-400/30 rounded-lg"></div>
                <div className="h-20 bg-pink-400/30 rounded-lg"></div>
              </div>

              <div className="h-28 bg-white/20 rounded-lg"></div>
              <div className="h-10 bg-white/10 rounded-lg"></div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}