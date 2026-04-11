import React from "react";
import { motion } from "framer-motion";
import { scrollToContact } from "../hooks/Useauditcta";

const Offer = () => {
  const boxVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.96 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const tags = ["Website Conversion Issues", "SEO & Google Ranking Check", "Missed Lead Opportunities"];

  return (
    <section id="audit" className="py-24 bg-[#f8f8f8] px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={boxVariants}
        className="max-w-5xl mx-auto bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#161616] rounded-[4rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-black/20"
      >
        {/* TOP GLOW — animated pulse */}
        <motion.div
          animate={{ opacity: [0.2, 0.7, 0.2], scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-40 bg-red-600/15 blur-[100px]"
        />

        {/* CORNER GLOWS */}
        <motion.div
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-0 right-0 w-64 h-64 bg-red-500/10 blur-[80px]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* ANIMATED GRID LINES */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}
        />

        <div className="relative z-10">
          {/* SCARCITY BADGE */}
          <motion.div variants={item}>
            <motion.span
              className="text-red-500 font-bold text-[10px] uppercase tracking-[0.4em] mb-6 block"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ● Limited: 4 Slots Remaining
            </motion.span>
          </motion.div>

          <motion.h2
            variants={item}
            className="text-4xl md:text-7xl font-medium tracking-tighter text-white mb-8 leading-[0.95]"
          >
            Turn Your Website <br className="hidden md:block" /> Into a Lead Machine
          </motion.h2>

          <motion.p
            variants={item}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          >
            We'll review your website, SEO, and ads to find exactly what's stopping
            you from getting more customers—and show you how to fix it.
          </motion.p>

          {/* TAGS */}
          <motion.div variants={item} className="flex flex-wrap justify-center gap-3 mb-12">
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.15)" }}
                className="px-5 py-2 rounded-full border border-white/5 bg-white/5 text-white/60 text-[10px] font-bold uppercase tracking-widest"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          <motion.div variants={item} className="flex flex-col items-center gap-6">
            <motion.button
              onClick={scrollToContact}
              whileHover={{ scale: 1.06, boxShadow: "0 20px 50px rgba(220,38,38,0.5)" }}
              whileTap={{ scale: 0.97 }}
              className="group bg-red-600 text-white px-12 py-5 rounded-full font-bold text-sm uppercase tracking-[0.2em] hover:bg-red-500 transition-all shadow-xl shadow-red-900/40 flex items-center gap-4"
            >
              Claim My Free Growth Audit
              <motion.svg
                width="15" height="15" viewBox="0 0 15 15" fill="none"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </motion.svg>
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