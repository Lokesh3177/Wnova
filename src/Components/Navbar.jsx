import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToContact, openWhatsApp } from "../hooks/Useauditcta";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Solutions", href: "#services" },
    { label: "Process",   href: "#process" },
    { label: "Contact",   href: "#contact" },
  ];

  const handleNav = (href) => {
    setMenuOpen(false);
    if (href === "#contact") {
      scrollToContact();
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
          {/* Logo */}
          <div className="text-xl font-bold tracking-tighter uppercase">Wnova</div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-10 text-[13px] font-medium uppercase tracking-widest text-slate-500">
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="hover:text-black transition"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <button
            onClick={scrollToContact}
            className="hidden md:block bg-red-500 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-red-600 transition-all"
          >
            Free Audit
          </button>

          {/* Mobile: hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-slate-800 origin-center transition-all"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-0.5 bg-slate-800"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-slate-800 origin-center transition-all"
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[65px] left-0 w-full z-40 bg-white border-b border-slate-100 shadow-lg px-8 py-6 flex flex-col gap-5 md:hidden"
          >
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="text-left text-sm font-medium uppercase tracking-widest text-slate-600 hover:text-black transition"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => { setMenuOpen(false); scrollToContact(); }}
              className="bg-red-500 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-red-600 transition-all text-center"
            >
              Free Audit
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;