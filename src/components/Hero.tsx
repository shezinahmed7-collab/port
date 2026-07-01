import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-100 mb-4">
          Shezin Ahamed
        </h1>
        <h2 className="text-2xl md:text-3xl font-medium text-emerald-400 mb-6">
          Artificial Intelligence & Data Science Undergraduate
        </h2>
        <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10 max-w-3xl">
          Results-driven AI & Data Science undergraduate with hands-on experience in machine learning,
          cloud data engineering, and AI system deployment. Specializing in translating research ideas
          into production-ready AI pipelines.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-emerald-500 text-slate-900 font-semibold hover:bg-emerald-400 transition-colors duration-200"
          >
            View My Research
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-slate-800 text-slate-200 font-semibold hover:bg-slate-700 border border-slate-700 transition-colors duration-200"
          >
            Get In Touch
            <Mail className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
