import React from "react";
import { motion } from "framer-motion";

const Problem = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const cardAnim = (i) => ({
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.15 },
    },
  });

  const problems = [
    {
      num: "01",
      title: "No leads from website",
      desc: "Not getting enough leads from your website — visitors come and go without taking action.",
    },
    {
      num: "02",
      title: "Low conversion rate",
      desc: "Visitors are not converting into paying customers — your website isn't built to persuade.",
    },
    {
      num: "03",
      title: "Wasted ad spend",
      desc: "Spending money on ads without real results — campaigns running but no measurable ROI.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-[#fcfcfc] to-white px-6 overflow-hidden">
      <motion.div
        className="max-w-6xl mx-auto text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={container}
      >
        <motion.span
          variants={fadeUp}
          className="text-red-500 text-[10px] font-bold uppercase tracking-[0.3em] bg-red-50 px-4 py-1.5 rounded-full"
        >
          Common Problems
        </motion.span>

        <motion.h2
          variants={fadeUp}
          className="text-4xl md:text-6xl font-medium tracking-tighter mt-6 text-[#1a1a1a] leading-tight"
        >
          Why Most Businesses <br className="hidden md:block" />
          Struggle to Get Customers Online
        </motion.h2>

        <motion.p variants={fadeUp} className="mt-6 text-slate-500 max-w-xl mx-auto text-lg leading-relaxed">
          If your online presence isn't generating consistent leads,
          you're likely facing one of these problems.
        </motion.p>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardAnim(i)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
              className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm transition-all duration-300 text-left relative overflow-hidden group"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-50/0 to-red-50/0 group-hover:from-red-50/60 group-hover:to-transparent transition-all duration-500" />

              <div className="relative z-10">
                <motion.div
                  className="w-10 h-10 bg-red-50 text-red-500 rounded-full flex items-center justify-center text-sm font-bold mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {p.num}
                </motion.div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">{p.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
              </div>

              {/* Animated bottom border on hover */}
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-red-500 rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Problem;