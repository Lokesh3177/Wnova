import React from "react";
import { motion } from "framer-motion";

const Problem = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white via-[#fcfcfc] to-white px-6 overflow-hidden">
      <motion.div
        className="max-w-6xl mx-auto text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.span
          variants={itemVariants}
          className="text-red-500 text-[10px] font-bold uppercase tracking-[0.3em] bg-red-50 px-4 py-1.5 rounded-full"
        >
          Common Problems
        </motion.span>

        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-6xl font-medium tracking-tighter mt-6 text-[#1a1a1a] leading-tight"
        >
          Why Most Businesses <br className="hidden md:block" />
          Struggle to Get Customers Online
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="mt-6 text-slate-500 max-w-xl mx-auto text-lg leading-relaxed"
        >
          If your online presence isn't generating consistent leads,
          you're likely facing one of these problems.
        </motion.p>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            "Not getting enough leads from your website",
            "Visitors are not converting into paying customers",
            "Spending money on ads without real results",
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="w-10 h-10 bg-red-50 text-red-500 rounded-full flex items-center justify-center text-sm font-bold mb-6 mx-auto">
                {index + 1}
              </div>
              <p className="text-slate-600 text-base leading-relaxed">{item}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Problem;