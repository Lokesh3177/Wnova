import React, { useState } from "react";
import { motion } from "framer-motion";
import { openWhatsApp, openCalendly, openEmail } from "../hooks/Useauditcta";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", business: "", email: "", phone: "" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // ── Option A: send to a free form service like Formspree ──────────────
    // Replace YOUR_FORM_ID with your Formspree form ID (https://formspree.io)
    // fetch("https://formspree.io/f/YOUR_FORM_ID", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(form),
    // });
    // ── Option B: open WhatsApp with the form data ────────────────────────
    const msg = `Hi! I'd like a Free Growth Audit.\nName: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\nPhone: ${form.phone}`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, "_blank");
    // ─────────────────────────────────────────────────────────────────────
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#f8f8f8] px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="text-red-500 text-[10px] font-bold uppercase tracking-[0.3em] bg-red-50 px-4 py-1.5 rounded-full">
            Free Growth Audit
          </span>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tighter mt-4 text-[#1a1a1a]">
            Let's Grow Your Business
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto text-base leading-relaxed">
            Tell us about your business and we'll review your website, SEO, and ads — completely free.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* LEFT — Quick Contact Options */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
              Prefer to reach out directly?
            </p>

            {/* WhatsApp */}
            <button
              onClick={openWhatsApp}
              className="flex items-center gap-4 bg-white border border-slate-100 rounded-2xl px-6 py-5 hover:shadow-md hover:border-green-200 transition-all duration-300 text-left group"
            >
              <span className="text-2xl">💬</span>
              <div>
                <p className="font-semibold text-slate-900 text-sm">Chat on WhatsApp</p>
                <p className="text-xs text-slate-400">Fastest response — usually within an hour</p>
              </div>
              <span className="ml-auto text-slate-300 group-hover:text-green-500 transition-colors">→</span>
            </button>

            {/* Calendly */}
            <button
              onClick={openCalendly}
              className="flex items-center gap-4 bg-white border border-slate-100 rounded-2xl px-6 py-5 hover:shadow-md hover:border-blue-200 transition-all duration-300 text-left group"
            >
              <span className="text-2xl">📅</span>
              <div>
                <p className="font-semibold text-slate-900 text-sm">Book a Call</p>
                <p className="text-xs text-slate-400">Schedule a free 20-min strategy call</p>
              </div>
              <span className="ml-auto text-slate-300 group-hover:text-blue-500 transition-colors">→</span>
            </button>

            {/* Email */}
            <button
              onClick={openEmail}
              className="flex items-center gap-4 bg-white border border-slate-100 rounded-2xl px-6 py-5 hover:shadow-md hover:border-red-200 transition-all duration-300 text-left group"
            >
              <span className="text-2xl">✉️</span>
              <div>
                <p className="font-semibold text-slate-900 text-sm">Send an Email</p>
                <p className="text-xs text-slate-400">hello@wnova.com</p>
              </div>
              <span className="ml-auto text-slate-300 group-hover:text-red-500 transition-colors">→</span>
            </button>

            {/* Trust line */}
            <p className="text-xs text-slate-400 text-center mt-4">
              ✔ 100% Free &nbsp;•&nbsp; No commitment &nbsp;•&nbsp; Response within 24 hrs
            </p>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 gap-4">
                <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center text-2xl">✓</div>
                <h3 className="text-xl font-semibold text-slate-900">We've got your details!</h3>
                <p className="text-slate-500 text-sm max-w-xs">
                  We'll review your business and get back to you within 24 hours with your free growth audit.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">
                  Or fill in the form
                </p>

                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-red-400 transition"
                />
                <input
                  required
                  type="text"
                  placeholder="Business name / website URL"
                  value={form.business}
                  onChange={(e) => setForm({ ...form, business: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-red-400 transition"
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-red-400 transition"
                />
                <input
                  type="tel"
                  placeholder="Phone number (optional)"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-red-400 transition"
                />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="bg-red-500 text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-[0.15em] hover:bg-red-600 transition-all shadow-lg shadow-red-200 mt-2"
                >
                  Claim My Free Growth Audit →
                </motion.button>

                <p className="text-[10px] text-slate-400 text-center">
                  No spam. We'll only contact you about your audit.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;