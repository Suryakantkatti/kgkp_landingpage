import React, { useState } from 'react';
import { INSIGHTS_ARTICLES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Clock, ArrowRight, User } from 'lucide-react';

interface InsightsProps {
  onScheduleQuery: (topic: string) => void;
}

export default function Insights({ onScheduleQuery }: InsightsProps) {
  const [activeArticle, setActiveArticle] = useState<typeof INSIGHTS_ARTICLES[0] | null>(null);

  return (
    <section id="insights" className="py-24 bg-[#FCFCFA] border-b border-[#E2E8F0] px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F7F1] text-[#023C6C] text-xs font-semibold uppercase tracking-wider font-mono border border-[#7EE7C1]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#B8A6FF]" />
            Knowledge Base
          </div>
          <h2 className="text-3.5xl md:text-5xl font-display font-medium text-[#111827] tracking-tight leading-tight">
            Consulting <span className="italic font-normal text-[#023C6C]">Insights & Directives</span>
          </h2>
          <p className="text-[#475569] font-sans text-base leading-relaxed">
            Where knowledge creates confidence. Stay informed on statutory deadlines, GST optimizing algorithms, and corporate compliance updates.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INSIGHTS_ARTICLES.map((article) => (
            <article 
              key={article.id}
              className="group bg-[#FFFFFF] rounded-3xl border border-[#E2E8F0] overflow-hidden shadow-xs hover:shadow-md hover:border-[#7EE7C1] transition-all duration-300 flex flex-col h-full"
            >
              {/* Optional Image */}
              <div className="h-48 w-full overflow-hidden relative">
                <img 
                  src={article.imageUrl} 
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#E8F7F1] text-[#023C6C] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm font-mono border border-[#7EE7C1]/10">
                  {article.category}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-3xs font-bold text-[#475569] font-mono uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {article.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-display font-bold text-[#111827] leading-snug group-hover:text-[#023C6C] transition-colors font-sans">
                    {article.title}
                  </h3>

                  <p className="text-xs md:text-sm text-[#475569] leading-relaxed font-sans line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-3xs text-[#475569] font-sans font-medium">
                    <User className="w-3.5 h-3.5 text-[#023C6C]" />
                    <span>CA. Anil K.P.</span>
                  </div>
                  <button
                    id={`btn-insight-read-${article.id}`}
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#023C6C] group/btn cursor-pointer py-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Detail Dialog Overlay */}
      <AnimatePresence>
        {activeArticle && (
          <div 
            id="insight-detail-backdrop"
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 bg-gray-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto cursor-pointer"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 border border-gray-150 shadow-2xl relative space-y-6 cursor-default max-h-[90vh] overflow-y-auto"
            >
              {/* Close pin */}
              <button
                id="insight-detail-close"
                onClick={() => setActiveArticle(null)}
                className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 p-2 rounded-full transition-colors cursor-pointer"
              >
                <XCloseIcon />
              </button>

              <div className="space-y-4">
                <span className="text-3xs font-bold text-[#023C6C] bg-[#023C6C]/10 border border-[#023C6C]/15 px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                  {activeArticle.category}
                </span>

                <h3 className="text-2xl md:text-3.5xl font-display font-bold text-gray-950 leading-tight">
                  {activeArticle.title}
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider pb-4 border-b border-gray-100">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#023C6C]" />
                    {activeArticle.date}
                  </span>
                  <span>|</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#023C6C]" />
                    {activeArticle.readTime}
                  </span>
                  <span>|</span>
                  <span className="flex items-center gap-1 text-gray-700">
                    <User className="w-3.5 h-3.5 text-emerald-600" />
                    By CA. Anil K.P.
                  </span>
                </div>
              </div>

              {/* Main Content Illustration */}
              <div className="h-60 rounded-2xl overflow-hidden">
                <img 
                  src={activeArticle.imageUrl} 
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="space-y-4 font-sans text-sm text-gray-650 leading-relaxed">
                <p className="font-semibold text-gray-900 text-base">
                  {activeArticle.summary}
                </p>
                <p>
                  At KGKP Consultancy, we believe that strategic clarity acts as a multiplier. Our practice groups help scaling entities structures under current Indian tax law acts. Implementing robust audit defense lines, maintaining zero-defect GST return folders, and filing ROC notifications prevents expensive retroactive MCA penalties.
                </p>
                <p>
                  For personalized queries or specific statutory filing briefs regarding this advisory sector, you can immediately schedule a direct diagnostic session with our CA team.
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  id="btn-dismiss-article-modal"
                  onClick={() => setActiveArticle(null)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-3 px-6 rounded-full text-xs transition-colors cursor-pointer"
                >
                  Close Article
                </button>
                <button
                  id="btn-booking-from-article"
                  onClick={() => {
                    onScheduleQuery(`Consultation regarding standard: ${activeArticle.title}`);
                    setActiveArticle(null);
                  }}
                  className="bg-[#023C6C] text-white hover:bg-[#023C6C]/90 font-bold py-3 px-6 rounded-full text-xs transition-transform cursor-pointer shadow-md uppercase tracking-wider"
                >
                  Schedule Section Brief
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function XCloseIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
