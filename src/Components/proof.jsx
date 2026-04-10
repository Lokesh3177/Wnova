import React from "react";
import { scrollToContact } from "../hooks/Useauditcta";

const Proof = () => {
  return (
    <section id="proof" className="py-20 bg-[#fcfcfc] px-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-20">
          <span className="text-red-500 text-[10px] font-bold uppercase tracking-[0.3em] bg-red-50 px-4 py-1.5 rounded-full">
            Our Work
          </span>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tighter mt-4 text-[#1a1a1a]">
            Real Results From Real Projects
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto text-base leading-relaxed">
            Here's how we help businesses build a strong online presence and attract more customers.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-12 gap-6">

          {/* LEFT - PRIMARY PROJECT */}
          <div className="md:col-span-7 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              Anemx – Business Website
            </h3>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              Helped a startup build a professional website that improves credibility
              and attracts potential customers online.
            </p>
            <div className="space-y-3 mb-6 text-sm text-slate-600">
              <p>
                <span className="font-semibold text-slate-900">Challenge: </span>
                Needed a strong online presence to reach customers.
              </p>
              <p>
                <span className="font-semibold text-slate-900">Solution: </span>
                Designed and developed a fast, modern website focused on user experience.
              </p>
              <p>
                <span className="font-semibold text-slate-900">Outcome: </span>
                A clean, high-performing site that builds trust and supports lead generation.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 p-4 rounded-xl text-center">
                <p className="text-sm font-semibold text-slate-900">Mobile Friendly</p>
                <p className="text-xs text-slate-500">Works on all devices</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl text-center">
                <p className="text-sm font-semibold text-slate-900">Fast Performance</p>
                <p className="text-xs text-slate-500">Optimized loading</p>
              </div>
            </div>
            <a
              href="https://anemxcom.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-semibold text-red-500 hover:underline"
            >
              View Live Project →
            </a>
            <p className="mt-3 text-xs text-slate-400">
              See how we can build something similar for your business.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="md:col-span-5 flex flex-col gap-6">

            {/* TESTIMONIAL */}
            <div className="bg-gradient-to-br from-[#111] to-[#1a1a1a] p-6 rounded-[2rem] text-white">
              <p className="text-red-500 text-sm font-semibold mb-3">Client Feedback</p>
              <p className="text-sm leading-relaxed text-slate-200">
                The communication was smooth and the final website looks professional
                and performs really well.
              </p>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-medium text-sm">Anemx Founder</p>
                <p className="text-xs text-slate-400">Startup Owner</p>
              </div>
            </div>

            {/* SECOND PROJECT */}
            <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300">
              <h4 className="text-lg font-semibold mb-2 text-slate-900">
                Business Landing Page
              </h4>
              <p className="text-sm text-slate-600 mb-4">
                Created a simple website to help a business showcase services and connect with customers online.
              </p>
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Website Development</span>
                <span className="text-red-500 font-semibold">Live</span>
              </div>
            </div>

          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button
            onClick={scrollToContact}
            className="bg-red-500 text-white px-10 py-4 rounded-full font-semibold hover:bg-red-600 transition shadow-lg"
          >
            Get Free Growth Audit
          </button>
          <p className="mt-3 text-sm text-slate-400">
            Let's build your success story next.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Proof;