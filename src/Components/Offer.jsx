import React from "react";
import { motion } from "framer-motion";
import { scrollToContact } from "../hooks/Useauditcta";

const Offer = () => {
  const boxVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="audit" className="py-24 bg-[#f8f8f8] px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={boxVariants}
        className="max-w-5xl mx-auto bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#161616] rounded-[4rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-black/20"
      >
        {/* TOP GLOW */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-32 bg-red-600/10 blur-[120px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <div className="relative z-10">
          <motion.span
            variants={itemVariants}
            className="text-red-500 font-bold text-[10px] uppercase tracking-[0.4em] mb-6 block"
          >
            Limited: 4 Slots Remaining
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-7xl font-medium tracking-tighter text-white mb-8 leading-[0.95]"
          >
            Turn Your Website <br className="hidden md:block" /> Into a Lead Machine
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          >
            We'll review your website, SEO, and ads to find exactly what's stopping
            you from getting more customers—and show you how to fix it.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              "Website Conversion Issues",
              "SEO & Google Ranking Check",
              "Missed Lead Opportunities",
            ].map((item) => (
              <span
                key={item}
                className="px-5 py-2 rounded-full border border-white/5 bg-white/5 text-white/60 text-[10px] font-bold uppercase tracking-widest"
              >
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col items-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToContact}
              className="group bg-red-600 text-white px-12 py-5 rounded-full font-bold text-sm uppercase tracking-[0.2em] hover:bg-red-500 transition-all shadow-xl shadow-red-900/40 flex items-center gap-4"
            >
              Claim My Free Growth Audit
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path
                  d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                  fill="currentColor"
                  fillRule="evenodd"
                  clipRule="evenodd"
                />
              </svg>
            </motion.button>

            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              Takes 30 seconds • 100% Free • No spam
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Offer;