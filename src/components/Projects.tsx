import React from 'react';
import { ExternalLink, Database, Cpu, Activity } from 'lucide-react';

const projects = [
  {
    title: "AIDOS v2 - AI-Driven Optimization of Solar Energy Systems",
    description: "Production web app, REST APIs, and n8n end-to-end automation pipeline.",
    tags: ["Web App", "REST API", "n8n", "Automation"],
    icon: <Activity className="h-6 w-6 text-emerald-400" />,
    link:  "https://didactic-sniffle-ff2uzlxe4-shezin1.vercel.app"
  },
  {
    title: "AIDOS v1 - Intelligent Solar Management",
    description: "Hybrid LSTM + Genetic Algorithm framework, NASA POWER database processing. Officially published independently on Zenodo.",
    tags: ["LSTM", "Genetic Algorithm", "NASA POWER", "Research Publication"],
    icon: <Cpu className="h-6 w-6 text-cyan-400" />,
    link: "https://doi.org/10.5281/zenodo.18359424" 
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-12 lg:px-24 bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12 flex items-center">
          <Database className="mr-4 text-cyan-400 h-8 w-8" />
          Featured Research & Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group flex flex-col justify-between p-8 rounded-2xl bg-slate-900 border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-900/20"
            >
              <div>
                <div className="mb-6 bg-slate-800/50 w-14 h-14 rounded-lg flex items-center justify-center">
                  {project.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-100 mb-4 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    View Publication
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
