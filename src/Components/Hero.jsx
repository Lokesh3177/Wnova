import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import image from "../assets/wnovabg.jpeg";
import { scrollToContact } from "../hooks/Useauditcta";

// Floating dot particle
const Particle = ({ delay, x, y, size }) => (
  <motion.div
    className="absolute rounded-full bg-red-400/20 pointer-events-none"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{ y: [0, -18, 0], opacity: [0.2, 0.5, 0.2] }}
    transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
  />
);

const Hero = () => {
  const particles = [
    { delay: 0,   x: "10%", y: "30%", size: 8  },
    { delay: 1.2, x: "80%", y: "20%", size: 12 },
    { delay: 0.6, x: "60%", y: "70%", size: 6  },
    { delay: 1.8, x: "30%", y: "80%", size: 10 },
    { delay: 0.3, x: "90%", y: "60%", size: 7  },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
  };

  const item = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
  };

  const scrollToServices = () => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 overflow-hidden">

      {/* BG IMAGE */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img src={image} alt="WNOVA" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fcfcfc] via-[#fcfcfc]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#fcfcfc]/30 to-transparent" />
      </motion.div>

      {/* FLOATING PARTICLES */}
      {particles.map((p, i) => <Particle key={i} {...p} />)}

      {/* ANIMATED RED GLOW BLOB */}
      <motion.div
        className="absolute right-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/5 rounded-full blur-[100px] pointer-events-none z-0"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* CONTENT */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="relative z-10 max-w-7xl mx-auto w-full"
      >
        <div className="max-w-2xl">

          {/* BRAND MARK */}
          <motion.div variants={item} className="inline-flex flex-col items-start mt-20 mb-7">
            <span className="text-2xl font-black tracking-tighter text-[#1a1a1a] leading-none">WNOVA</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-red-500 mt-0.5">Scaling Sounds</span>
          </motion.div>

          {/* HEADLINE — each word animates separately */}
          <div className="overflow-hidden">
            <motion.h1
              variants={item}
              className="text-5xl md:text-7xl font-medium tracking-tighter leading-[0.95] text-slate-900"
            >
              Get More Customers <br />
              <motion.span
                className="text-red-500 inline-block"
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                With a Complete Digital System
              </motion.span>
            </motion.h1>
          </div>

          {/* SUBTEXT */}
          <motion.p variants={item} className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed max-w-md">
            We create high-converting websites and mobile apps, optimize SEO & AEO,
            and run Meta & Google ads.
          </motion.p>

          {/* BUTTONS */}
          <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row gap-4">
            <motion.button
              onClick={scrollToContact}
              whileHover={{ scale: 1.05, boxShadow: "0 16px 40px rgba(229,62,62,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="bg-red-500 text-white px-10 py-4 rounded-full font-semibold hover:bg-red-600 transition-all shadow-xl shadow-red-200"
            >
              Get Free Growth Audit
            </motion.button>
            <motion.button
              onClick={scrollToServices}
              whileHover={{ scale: 1.03, x: 4 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white/80 backdrop-blur-sm border border-slate-200 text-slate-900 px-10 py-4 rounded-full font-semibold hover:bg-white transition-all"
            >
              View Our Services →
            </motion.button>
          </motion.div>

          {/* SCROLL INDICATOR */}
          <motion.div
            variants={item}
            className="mt-16 flex items-center gap-3"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-5 h-8 border-2 border-slate-300 rounded-full flex items-start justify-center pt-1.5"
            >
              <div className="w-1 h-1.5 bg-slate-400 rounded-full" />
            </motion.div>
            <span className="text-xs text-slate-400 font-medium tracking-widest uppercase">Scroll to explore</span>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default Hero;