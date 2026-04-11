import React from "react";
import { motion } from "framer-motion";
import { WnovaLogo } from "./Navbar";
import { scrollToContact } from "../hooks/Useauditcta";

const Footer = () => {
  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Process",  href: "#process"  },
    { label: "Our Work", href: "#proof"    },
    { label: "Contact",  href: "#contact"  },
  ];

  const serviceLinks = [
    "Website Development",
    "Mobile App Development",
    "Digital Marketing",
  ];

  const handleNav = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={container}
      className="bg-[#0d0d0d] px-6 md:px-12 pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/[0.06]">

          {/* BRAND */}
          <motion.div variants={fadeUp}>
            <motion.div whileHover={{ scale: 1.03 }} className="inline-block">
              <WnovaLogo dark={true} size="md" />
            </motion.div>
            <p className="text-sm text-white/30 mt-5 leading-relaxed max-w-xs">
              We build high-converting websites, optimize SEO, and run ads that
              bring real customers to your business.
            </p>
            <motion.button
              onClick={scrollToContact}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 28px rgba(229,62,62,0.35)" }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 bg-red-600 hover:bg-red-500 text-white text-[10px] font-bold uppercase tracking-[0.18em] px-6 py-3 rounded-full transition-all"
            >
              Get Free Audit
            </motion.button>
          </motion.div>

          {/* NAV */}
          <motion.div variants={fadeUp}>
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/20 mb-5">Navigate</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <motion.button
                    onClick={() => handleNav(link.href)}
                    whileHover={{ x: 6, color: "#fff" }}
                    className="text-sm text-white/35 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <motion.span
                      className="w-0 h-0.5 bg-red-500 rounded-full group-hover:w-3 transition-all duration-300"
                    />
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* SERVICES */}
          <motion.div variants={fadeUp}>
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/20 mb-5">Services</p>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <motion.button
                    onClick={() => handleNav("#services")}
                    whileHover={{ x: 6, color: "#fff" }}
                    className="text-sm text-white/35 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <motion.span
                      className="w-0 h-0.5 bg-red-500 rounded-full group-hover:w-3 transition-all duration-300"
                    />
                    {s}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* BOTTOM */}
        <motion.div
          variants={fadeUp}
          className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-[11px] text-white/15">
            © {new Date().getFullYear()} WNOVA. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-[11px] text-white/15">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Made in India
            </span>
            <a href="#" className="text-[11px] text-white/15 hover:text-white/40 transition">Privacy</a>
            <a href="#" className="text-[11px] text-white/15 hover:text-white/40 transition">Terms</a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;