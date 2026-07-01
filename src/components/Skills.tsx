import React from 'react';
import { Award, Code2 } from 'lucide-react';

const certifications = [
  {
    title: "Oracle Cloud Infrastructure (OCI) 2025 AI Foundations Associate",
    details: "GenAI, Deep Learning, OCI AI Services"
  },
  {
    title: "Google Cloud: Prepare Data for ML APIs",
    details: "Dataprep, Dataflow, Dataproc"
  },
  {
    title: "Google Cloud: Store, Process, and Manage Data",
    details: "Cloud Functions, Pub/Sub, Cloud Storage"
  }
];

const skills = [
  "Python",
  "C++",
  "Machine Learning",
  "Feature Engineering",
  "Model Evaluation",
  "AI Automation",
  "Robotic Perception"
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 md:px-12 lg:px-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Certifications */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-8 flex items-center">
            <Award className="mr-4 text-emerald-400 h-8 w-8" />
            Certifications
          </h2>
          <div className="space-y-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-5 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-emerald-500/30 transition-colors"
              >
                <h3 className="text-lg font-semibold text-slate-100 mb-1">{cert.title}</h3>
                <p className="text-sm text-cyan-400">{cert.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-8 flex items-center">
            <Code2 className="mr-4 text-cyan-400 h-8 w-8" />
            Core Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 font-medium hover:bg-slate-700 hover:text-emerald-400 transition-colors cursor-default"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
