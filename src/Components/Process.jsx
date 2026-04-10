import React from "react";
import { motion } from "framer-motion";
import { scrollToContact } from "../hooks/Useauditcta";

const Process = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const steps = [
    {
      id: "01",
      title: "Audit & Strategy",
      color: "bg-slate-900",
      desc: "We review your website, SEO, and ads to find what's stopping you from getting more customers.",
    },
    {
      id: "02",
      title: "Build & Launch",
      color: "bg-red-600",
      desc: "We create your website, optimize SEO, and launch targeted campaigns to start generating leads.",
    },
    {
      id: "03",
      title: "Optimize & Scale",
      color: "bg-slate-900",
      desc: "We track performance, improve results, and scale what works to grow your business consistently.",
    },
  ];

  return (
    <section id="process" className="py-24 bg-[#fcfcfc] px-6 overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* HEADER */}
        <motion.div variants={cardVariants} className="text-center mb-24">
          <span className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] border-b border-slate-200 pb-2">
            Our Process
          </span>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tighter mt-8 text-[#1a1a1a]">
            How We Help You Get More Customers
          </h2>
        </motion.div>

        {/* STEPS */}
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="relative z-10"
            >
              <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200 transition-all duration-500 h-full">
                <div
                  className={`${step.color} w-10 h-10 text-white rounded-full flex items-center justify-center text-xs font-bold mb-8 shadow-lg`}
                >
                  {step.id}
                </div>
                <h3 className="text-2xl font-medium mb-4 text-[#1a1a1a] tracking-tight">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div variants={cardVariants} className="text-center mt-20">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="bg-black text-white px-12 py-5 rounded-full font-bold text-sm uppercase tracking-[0.2em] shadow-xl"
          >
            Start Your Free Growth Audit
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Process;