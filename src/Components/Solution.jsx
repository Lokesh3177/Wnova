import React from "react";
import { motion } from "framer-motion";
import { scrollToContact } from "../hooks/Useauditcta";

const Solution = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const cardUp = {
    hidden: { opacity: 0, y: 50, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
  };

  const services = [
    {
      icon: "🌐",
      title: "Website Development",
      desc: "We create fast, modern, and SEO-friendly websites that turn visitors into customers.",
      tags: ["SEO Friendly", "Fast Loading", "Mobile First", "Lead Capture"],
      style: "light",
    },
    {
      icon: "📱",
      title: "Mobile App Development",
      desc: "We build powerful and user-friendly mobile apps for your business growth.",
      tags: ["iOS & Android", "User Friendly", "Scalable", "Custom Built"],
      style: "dark",
    },
    {
      icon: "📈",
      title: "Digital Marketing",
      desc: "We help you get more leads and customers through SEO, social media, and ads.",
      tags: ["SEO", "Social Media", "Google Ads", "Meta Ads"],
      style: "red",
    },
  ];

  const whyItems = [
    { label: "Leads Focused",        sub: "Everything built to convert"       },
    { label: "ROI Focused",           sub: "Results that matter to you"        },
    { label: "Transparent Reporting", sub: "You always know what's happening"  },
    { label: "One Partner",           sub: "Website + App + Marketing"         },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-[#f8f8f8] px-6 overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={container}
        className="max-w-7xl mx-auto"
      >
        {/* HEADER */}
        <motion.div variants={cardUp} className="text-center mb-20">
          <span className="text-red-500 text-[10px] font-bold uppercase tracking-[0.3em] bg-red-50 px-4 py-1.5 rounded-full">
            Our Services
          </span>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tighter mt-6 text-[#1a1a1a]">
            What We Do
          </h2>
          <p className="mt-4 text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
            We provide complete digital solutions with a conversion focus — built to grow your business.
          </p>
        </motion.div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* WEBSITE */}
          <motion.div
            variants={cardUp}
            whileHover={{ y: -10, boxShadow: "0 24px 48px rgba(0,0,0,0.08)" }}
            className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-between transition-shadow duration-500 group"
          >
            <div>
              <motion.span
                className="text-3xl mb-6 block"
                whileHover={{ scale: 1.2, rotate: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                🌐
              </motion.span>
              <h3 className="text-2xl font-semibold mb-4 tracking-tight text-[#1a1a1a]">Website Development</h3>
              <p className="text-slate-500 leading-relaxed">We create fast, modern, and SEO-friendly websites that turn visitors into customers.</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {["SEO Friendly", "Fast Loading", "Mobile First", "Lead Capture"].map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1.5 bg-slate-50 text-slate-400 rounded-full text-[10px] font-bold uppercase tracking-widest border border-slate-100"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
            <motion.div className="absolute bottom-0 left-8 right-8 h-0.5 bg-slate-100 rounded-full" />
          </motion.div>

          {/* MOBILE APP */}
          <motion.div
            variants={cardUp}
            whileHover={{ y: -10 }}
            className="bg-black p-10 rounded-[3rem] text-white flex flex-col justify-between relative overflow-hidden group transition-all duration-500"
          >
            <motion.div
              className="absolute -top-20 -right-20 w-48 h-48 bg-red-500/10 rounded-full blur-[80px]"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative z-10">
              <motion.span
                className="text-3xl mb-6 block"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                📱
              </motion.span>
              <h3 className="text-2xl font-semibold mb-4 tracking-tight text-white">Mobile App Development</h3>
              <p className="text-slate-400 leading-relaxed">We build powerful and user-friendly mobile apps for your business growth.</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-2 relative z-10">
              {["iOS & Android", "User Friendly", "Scalable", "Custom Built"].map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1.5 bg-white/5 text-white/40 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/5"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* DIGITAL MARKETING */}
          <motion.div
            variants={cardUp}
            whileHover={{ y: -10, backgroundColor: "#c53030" }}
            className="bg-red-500 p-10 rounded-[3rem] text-white flex flex-col justify-between transition-colors duration-300 group"
          >
            <div>
              <motion.span
                className="text-3xl mb-6 block"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                📈
              </motion.span>
              <h3 className="text-2xl font-semibold mb-4 tracking-tight">Digital Marketing</h3>
              <p className="text-red-100 leading-relaxed">We help you get more leads and customers through SEO, social media, and ads.</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {["SEO", "Social Media", "Google Ads", "Meta Ads"].map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
                  className="px-3 py-1.5 bg-white/10 text-white/70 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* WHY WNOVA STRIP */}
        <motion.div
          variants={cardUp}
          className="mt-6 bg-white rounded-[2rem] border border-slate-100 p-10 grid grid-cols-2 sm:grid-cols-4 gap-6"
        >
          {whyItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ x: 4 }}
              className="flex flex-col gap-1"
            >
              <span className="flex items-center gap-2 text-sm font-semibold text-[#1a1a1a]">
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                />
                {item.label}
              </span>
              <p className="text-xs text-slate-400 pl-3.5">{item.sub}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div variants={cardUp} className="text-center mt-16">
          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
            whileTap={{ scale: 0.95 }}
            className="group bg-black text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-slate-800 transition-all shadow-2xl inline-flex items-center gap-4"
          >
            Get Your Free Growth Audit
            <motion.span
              className="inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Solution;