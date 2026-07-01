import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer id="contact" className="py-12 px-6 md:px-12 lg:px-24 bg-slate-950 border-t border-slate-800">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Location & Copyright */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center text-slate-300">
            <MapPin className="h-4 w-4 mr-2 text-emerald-400" />
            <span>Randathani, Kerala, India</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Shezin Ahamed. All rights reserved.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-4">
          <a
            href="mailto:shezinahmed7@gmail.com"
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 transition-colors"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 transition-colors"
            aria-label="GitHub"
          >
            <FaGithub className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="h-5 w-5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
