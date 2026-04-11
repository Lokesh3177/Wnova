import React from "react";
import { motion } from "framer-motion";
import { scrollToContact } from "../hooks/Useauditcta";

const Process = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const steps = [
    {
      id: "01",
      title: "Audit & Strategy",
      color: "bg-slate-900",
      desc: "We review your website, SEO, and ads to find what's stopping you from getting more customers.",
      detail: "Deep analysis of your current digital presence",
    },
    {
      id: "02",
      title: "Build & Launch",
      color: "bg-red-600",
      desc: "We create your website, optimize SEO, and launch targeted campaigns to start generating leads.",
      detail: "Full execution from design to live deployment",
    },
    {
      id: "03",
      title: "Optimize & Scale",
      color: "bg-slate-900",
      desc: "We track performance, improve results, and scale what works to grow your business consistently.",
      detail: "Data-driven improvements every week",
    },
  ];

  return (
    <section id="process" className="py-24 bg-[#fcfcfc] px-6 overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={container}
      >
        {/* HEADER */}
        <motion.div variants={fadeUp} className="text-center mb-24">
          <motion.span
            className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] border-b border-slate-200 pb-2"
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "auto", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Our Process
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tighter mt-8 text-[#1a1a1a]">
            How We Help You Get More Customers
          </h2>
        </motion.div>

        {/* STEPS */}
        <div className="grid md:grid-cols-3 gap-12 relative">

          {/* ANIMATED CONNECTOR LINE */}
          <div className="hidden md:block absolute top-10 left-[16.67%] right-[16.67%] h-[1px] overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-slate-200 via-red-300 to-slate-200"
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="relative z-10"
            >
              <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200 transition-all duration-500 h-full group relative overflow-hidden">

                {/* Hover background sweep */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-slate-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative z-10">
                  <motion.div
                    className={`${step.color} w-10 h-10 text-white rounded-full flex items-center justify-center text-xs font-bold mb-8 shadow-lg`}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {step.id}
                  </motion.div>

                  <h3 className="text-2xl font-medium mb-4 text-[#1a1a1a] tracking-tight">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-light mb-4">{step.desc}</p>

                  {/* Detail line — appears on hover */}
                  <motion.p
                    className="text-xs text-red-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    → {step.detail}
                  </motion.p>
                </div>

                {/* Bottom accent bar */}
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-red-500 to-red-400 rounded-b-[3rem]"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div variants={fadeUp} className="text-center mt-20">
          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
            whileTap={{ scale: 0.95 }}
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