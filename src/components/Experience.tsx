import React from 'react';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    title: "AI Research Intern",
    company: "Deephub AI",
    period: "2023 - Present",
    description: "Highlighted ML model development, feature engineering, exploratory data analysis (EDA), and bridging theoretical models with production needs."
  },
  {
    title: "Campus Mantri (Campus Ambassador)",
    company: "GeeksforGeeks",
    period: "2022 - 2023",
    description: "Demonstrated technical leadership, community building, and facilitating peer learning in DSA and competitive programming."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 md:px-12 lg:px-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12 flex items-center">
          <Briefcase className="mr-4 text-emerald-400 h-8 w-8" />
          Experience
        </h2>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
          {experiences.map((exp, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              {/* Icon */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-900 bg-emerald-500 text-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase className="h-4 w-4" />
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl bg-slate-800/50 border border-slate-700 shadow-xl hover:border-emerald-500/30 transition-colors duration-300">
                <div className="flex flex-col mb-2">
                  <h3 className="text-xl font-bold text-slate-100">{exp.title}</h3>
                  <span className="text-cyan-400 font-medium">{exp.company}</span>
                  <span className="text-slate-400 text-sm mt-1">{exp.period}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
