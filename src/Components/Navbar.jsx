import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToContact } from "../hooks/Useauditcta";

export const WnovaLogo = ({ dark = false, size = "md" }) => {
  const s = { sm: 0.72, md: 1, lg: 1.3 }[size] ?? 1;
  const sub = dark ? "#666666" : "#aaaaaa";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: `${10 * s}px` }}>
      <svg width={36 * s} height={36 * s} viewBox="0 0 36 36" fill="none" aria-label="WNOVA icon">
        <rect x="0" y="0" width="36" height="36" rx="10" fill="#e53e3e" />
        <path d="M7 8 L12 26 L18 12 L24 26 L29 8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <span style={{
          fontFamily: "'Righteous', system-ui, sans-serif",
          fontWeight: 400,
          fontSize: `${22 * s}px`,
          letterSpacing: "1px",
          lineHeight: 1,
        }}>
          <span style={{ color: dark ? "#ffffff" : "#1a1a1a" }}>wno</span>
          <span style={{ color: "#e53e3e" }}>va</span>
        </span>
        <span style={{
          fontFamily: "'Righteous', system-ui, sans-serif",
          fontWeight: 400,
          fontSize: `${7.5 * s}px`,
          letterSpacing: "2px",
          color: sub,
          marginTop: "3px",
          textTransform: "uppercase",
        }}>
          Scaling Sounds
        </span>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNav = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/98 shadow-sm shadow-black/5" : "bg-white/80"
          } backdrop-blur-md border-b border-slate-100`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          >
            <WnovaLogo dark={false} size="md" />
          </motion.button>

          <div className="hidden md:flex gap-10 text-[13px] font-medium uppercase tracking-widest text-slate-500">
            {links.map((l, i) => (
              <motion.button
                key={l.label}
                onClick={() => handleNav(l.href)}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative hover:text-black transition group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300 rounded-full" />
              </motion.button>
            ))}
          </div>

          <motion.button
            onClick={scrollToContact}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            whileHover={{ scale: 1.06, boxShadow: "0 8px 28px rgba(229,62,62,0.4)" }}
            whileTap={{ scale: 0.96 }}
            className="hidden md:block bg-red-500 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-red-600 transition-colors"
          >
            Free Audit
          </motion.button>

          <button onClick={() => setMenuOpen(o => !o)} className="md:hidden flex flex-col gap-1.5 p-2">
            <motion.span animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="block w-6 h-0.5 bg-slate-800 origin-center" />
            <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="block w-6 h-0.5 bg-slate-800" />
            <motion.span animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="block w-6 h-0.5 bg-slate-800 origin-center" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[61px] left-0 w-full z-40 bg-white border-b border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="px-8 py-6 flex flex-col gap-5">
              <div className="mb-2"><WnovaLogo dark={false} size="sm" /></div>
              {links.map((l, i) => (
                <motion.button
                  key={l.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => handleNav(l.href)}
                  className="text-left text-sm font-medium uppercase tracking-widest text-slate-600 hover:text-black transition"
                >
                  {l.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={() => { setMenuOpen(false); scrollToContact(); }}
                className="bg-red-500 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-red-600 transition text-center"
              >
                Free Audit
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;