import React from "react";
import { motion } from "framer-motion";
import { scrollToContact } from "../hooks/Useauditcta";

const Proof = () => {
  return (
    <section id="proof" className="py-20 bg-[#fcfcfc] px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-red-500 text-[10px] font-bold uppercase tracking-[0.3em] bg-red-50 px-4 py-1.5 rounded-full">
            Our Work
          </span>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tighter mt-4 text-[#1a1a1a]">
            Real Results From Real Projects
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto text-base leading-relaxed">
            Here's how we help businesses build a strong online presence and attract more customers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-6">

          {/* LEFT — slides in from left */}
          <motion.div
            className="md:col-span-7 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
          >
            {/* Hover shimmer */}
            <motion.div className="absolute inset-0 bg-gradient-to-br from-slate-50/0 to-slate-50/0 group-hover:from-slate-50/80 group-hover:to-transparent transition-all duration-500" />

            <div className="relative z-10">
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Anemx – Business Website</h3>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Helped a startup build a professional website that improves credibility
                and attracts potential customers online.
              </p>
              <div className="space-y-3 mb-6 text-sm text-slate-600">
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="font-semibold text-slate-900">Challenge: </span>
                  Needed a strong online presence to reach customers.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 }}
                >
                  <span className="font-semibold text-slate-900">Solution: </span>
                  Designed and developed a fast, modern website focused on user experience.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <span className="font-semibold text-slate-900">Outcome: </span>
                  A clean, high-performing site that builds trust and supports lead generation.
                </motion.p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: "Mobile Friendly", sub: "Works on all devices" },
                  { label: "Fast Performance", sub: "Optimized loading" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="bg-slate-50 p-4 rounded-xl text-center"
                    whileHover={{ scale: 1.03, backgroundColor: "#fff5f5" }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.sub}</p>
                  </motion.div>
                ))}
              </div>

              <motion.a
                href="https://anemxcom.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-semibold text-red-500 hover:underline gap-1"
                whileHover={{ x: 4 }}
              >
                View Live Project →
              </motion.a>
            </div>
          </motion.div>

          {/* RIGHT — slides in from right */}
          <motion.div
            className="md:col-span-5 flex flex-col gap-6"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <motion.div
              className="bg-gradient-to-br from-[#111] to-[#1a1a1a] p-6 rounded-[2rem] text-white relative overflow-hidden"
              whileHover={{ y: -4 }}
            >
              {/* Animated glow */}
              <motion.div
                className="absolute -top-10 -right-10 w-32 h-32 bg-red-500/10 rounded-full blur-[40px]"
                animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <div className="relative z-10">
                <p className="text-red-500 text-sm font-semibold mb-3">Client Feedback</p>
                <p className="text-sm leading-relaxed text-slate-200">
                  "The communication was smooth and the final website looks professional
                  and performs really well."
                </p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-medium text-sm">Anemx Founder</p>
                  <p className="text-xs text-slate-400">Startup Owner</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm"
              whileHover={{ y: -4, boxShadow: "0 12px 28px rgba(0,0,0,0.07)" }}
            >
              <h4 className="text-lg font-semibold mb-2 text-slate-900">Business Landing Page</h4>
              <p className="text-sm text-slate-600 mb-4">
                Created a simple website to help a business showcase services and connect with customers online.
              </p>
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Website Development</span>
                <motion.span
                  className="text-red-500 font-semibold"
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ● Live
                </motion.span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.05, boxShadow: "0 16px 32px rgba(229,62,62,0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="bg-red-500 text-white px-10 py-4 rounded-full font-semibold hover:bg-red-600 transition shadow-lg"
          >
            Get Free Growth Audit
          </motion.button>
          <p className="mt-3 text-sm text-slate-400">Let's build your success story next.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Proof;