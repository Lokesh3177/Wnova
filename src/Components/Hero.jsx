import React from "react";
import { motion } from "framer-motion";
import image from "../assets/wnovabg.jpeg";
import { scrollToContact } from "../hooks/Useauditcta";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0"
      >
        <img src={image} alt="Wnova Digital Growth" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fcfcfc] via-[#fcfcfc]/80 to-transparent"></div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative z-10 max-w-7xl mx-auto w-full"
      >
        <div className="max-w-2xl">
          <motion.span variants={itemVariants} className="inline-block bg-black text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Wnova = New Wave Digital Growth
          </motion.span>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-medium tracking-tighter leading-[0.95] text-slate-900">
            Get More Customers <br />
            <span className="text-red-500">With a Complete Digital System</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed max-w-md">
            We create high-converting websites and mobile apps, optimize SEO & AEO, and run Meta & Google ads.
          </motion.p>

          <motion.div variants={itemVariants}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 mb-6">
              {/* PRIMARY CTA — opens contact section */}
              <button
                onClick={scrollToContact}
                className="bg-red-500 text-white px-10 py-4 rounded-full font-semibold hover:bg-red-600 transition-all shadow-xl"
              >
                Get Free Growth Audit
              </button>
              {/* SECONDARY CTA — scrolls to services */}
              <button
                onClick={scrollToServices}
                className="bg-white/80 backdrop-blur-sm border border-slate-200 text-slate-900 px-10 py-4 rounded-full font-semibold hover:bg-white transition-all"
              >
                View Our Services →
              </button>
            </div>
            <p className="text-sm text-slate-500">
              ✔ Website + App + SEO + Ads working together for real business growth
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;