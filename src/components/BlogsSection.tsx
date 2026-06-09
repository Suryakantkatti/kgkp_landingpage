import React from 'react';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';

interface BlogPost {
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
}

export default function BlogsSection() {
  const blogPosts: BlogPost[] = [
    {
      title: "Navigating the New GST Amendments",
      category: "TAX LAW",
      date: "June 08, 2026",
      readTime: "5 min read",
      summary: "An in-depth analysis of recent GST Council updates, compliance restructuring, and new electronic invoice declaration thresholds affecting scaling MSMEs."
    },
    {
      title: "Strategic Corporate Tax Planning for FY 2026-27",
      category: "CORPORATE FINANCE",
      date: "May 24, 2026",
      readTime: "7 min read",
      summary: "Modern guidelines for structuring corporate assets, optimizing allowable business expenses, and aligning provisions under the updated corporate rate regimes."
    },
    {
      title: "Understanding MCA Compliance for Startups",
      category: "SECRETARIAL",
      date: "April 15, 2026",
      readTime: "4 min read",
      summary: "A fundamental compliance map outlining strict board meeting schedules, statutory registers maintenance, and annual Return of Allotment filing routines."
    }
  ];

  return (
    <section id="blogs-section" className="bg-[#FAFBFD] py-24 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#023C6C] block">
              RESOURCES & WISDOM
            </span>
            <div className="h-0.5 w-12 bg-[#023C6C]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-slate-900 leading-tight">
            Corporate Insights & Updates
          </h2>
          <p className="text-slate-500 font-sans text-sm md:text-base leading-relaxed font-light">
            Stay aligned with statutory changes, corporate regulatory reforms, and financial planning mechanisms designed by our senior partners.
          </p>
        </div>

        {/* 3-Column Minimalist Grid (No heavy boxes or card borders) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {blogPosts.map((post, idx) => (
            <article 
              key={idx} 
              className="group flex flex-col justify-between space-y-4 pt-4 border-t border-slate-200/60 hover:border-[#023C6C] transition-colors duration-300"
            >
              <div className="space-y-3">
                {/* Meta Row */}
                <div className="flex items-center gap-4 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  <span className="text-[#023C6C]">{post.category}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    {post.date}
                  </span>
                </div>

                {/* Typography Title */}
                <h3 className="text-lg md:text-xl font-serif font-semibold text-slate-950 group-hover:text-[#023C6C] transition-colors duration-200 leading-snug">
                  {post.title}
                </h3>

                {/* Paragraph Content */}
                <p className="text-slate-600 font-sans text-xs sm:text-sm leading-relaxed text-justify line-clamp-3">
                  {post.summary}
                </p>
              </div>

              {/* Minimal text link */}
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#023C6C] group-hover:text-emerald-600 tracking-wider uppercase transition-colors cursor-pointer">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
