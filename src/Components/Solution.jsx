import React from "react";
import { motion } from "framer-motion";
import { scrollToContact } from "../hooks/Useauditcta";

const Solution = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-[#f8f8f8] px-6 overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        {/* HEADER */}
        <motion.div variants={cardVariants} className="text-center mb-20">
          <span className="text-red-500 text-[10px] font-bold uppercase tracking-[0.3em] bg-red-50 px-4 py-1.5 rounded-full">
            Our Services
          </span>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tighter mt-6 text-[#1a1a1a]">
            Get More Customers With a Complete Digital System
          </h2>
        </motion.div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* WEBSITE + APP */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -8 }}
            className="md:col-span-8 bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-between transition-shadow duration-500"
          >
            <div>
              <h3 className="text-3xl font-semibold mb-4 tracking-tight">
                High-Converting Websites & Mobile Apps
              </h3>
              <p className="text-slate-500 text-lg max-w-md leading-relaxed">
                Fast, modern systems designed to turn visitors into leads.
              </p>
            </div>
            <div className="mt-12 flex flex-wrap gap-3">
              {["Responsive", "Lead Capture", "Fast Performance", "Mobile-First"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-slate-50 text-slate-400 rounded-full text-xs font-bold uppercase tracking-widest border border-slate-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* SEO */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -8 }}
            className="md:col-span-4 bg-black p-12 rounded-[3rem] text-white flex flex-col justify-between relative overflow-hidden group transition-all duration-500"
          >
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-red-500/10 blur-[80px] group-hover:bg-red-500/30 transition-all duration-1000" />
            <div>
              <h3 className="text-2xl font-semibold mb-4 leading-snug text-white">
                SEO & AEO Optimization
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Rank higher so customers easily find your business.
              </p>
            </div>
            <div className="mt-8 border-t border-white/10 pt-8 text-sm text-slate-400">
              ✔ Higher rankings • ✔ More traffic
            </div>
          </motion.div>

          {/* ADS */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -8 }}
            className="md:col-span-4 bg-red-500 p-12 rounded-[3rem] text-white hover:bg-red-600 transition-colors duration-300"
          >
            <h3 className="text-2xl font-semibold leading-tight">Meta & Google Ads</h3>
            <p className="text-red-100 mt-4 leading-relaxed">
              Run campaigns that bring high-quality leads.
            </p>
          </motion.div>

          {/* WHY WNOVA */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -8 }}
            className="md:col-span-8 bg-white p-12 rounded-[3rem] border border-slate-100"
          >
            <h3 className="text-2xl font-semibold mb-4">Why Choose Wnova</h3>
            <p className="text-slate-500 mb-8">
              One complete system focused on measurable results.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {["Leads focused", "ROI focused", "Transparent reporting", "One place"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div variants={cardVariants} className="text-center mt-20">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="group bg-black text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-slate-800 transition-all shadow-2xl flex items-center gap-4 mx-auto"
          >
            Get Your Free Growth Audit
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Solution;