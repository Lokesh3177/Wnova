import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* TOP */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">

          {/* BRAND */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold tracking-tight text-[#1a1a1a]">
              Wnova
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              New Wave Digital Growth
            </p>
          </div>

          {/* NAV LINKS */}
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#services" className="hover:text-black transition">
              Services
            </a>
            <a href="#proof" className="hover:text-black transition">
              Work
            </a>
            <a href="#process" className="hover:text-black transition">
              Process
            </a>
            <a href="#contact" className="hover:text-black transition">
              Contact
            </a>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition"
          >
            Get Audit
          </a>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-slate-100 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">

          <p>© {new Date().getFullYear()} Wnova. All rights reserved.</p>

          <div className="flex gap-4">
            <span>Built for growth 🚀</span>
            <span>India</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;