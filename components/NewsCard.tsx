
import React from 'react';
import { NewsArticle } from '../types';
import { Clock, User } from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
  layout?: 'grid' | 'list' | 'hero';
}

const NewsCard: React.FC<NewsCardProps> = ({ article, layout = 'grid' }) => {
  if (layout === 'hero') {
    return (
      <div className="relative h-[600px] w-full group overflow-hidden rounded-2xl bg-gray-900 shadow-2xl">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-10 text-white w-full lg:w-4/5">
          <span className="bg-red-600 text-white px-4 py-1.5 rounded text-[11px] font-black uppercase mb-6 inline-block tracking-[0.2em]">
            {article.category}
          </span>
          <h2 className="text-4xl md:text-6xl font-black mb-6 news-title leading-[1.1] hover:text-red-400 cursor-pointer transition-colors">
            {article.title}
          </h2>
          <div className="flex items-center gap-6 text-[12px] font-bold text-gray-300 uppercase tracking-widest">
            <span className="flex items-center gap-2 border-r border-white/20 pr-6"><User size={16} className="text-red-500" /> {article.author}</span>
            <span className="flex items-center gap-2"><Clock size={16} className="text-red-500" /> {article.date}</span>
          </div>
        </div>
      </div>
    );
  }

  if (layout === 'list') {
    return (
      <div className="flex gap-6 group cursor-pointer border-b border-gray-100 pb-6 last:border-0">
        <div className="w-40 h-28 overflow-hidden rounded-xl shrink-0">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="flex-1">
          <span className="text-red-600 text-[10px] font-black uppercase tracking-widest mb-2 block">
            {article.category}
          </span>
          <h3 className="text-xl font-bold news-title group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h3>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed font-medium">{article.summary || article.content.substring(0, 100)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="h-56 overflow-hidden relative">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-red-600 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-red-100">
            {article.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-black news-title group-hover:text-red-600 transition-colors mb-4 line-clamp-2 leading-tight">
          {article.title}
        </h3>
        <p className="text-gray-500 text-[14px] line-clamp-3 mb-6 leading-relaxed font-medium">
          {article.summary || article.content.substring(0, 140) + '...'}
        </p>
        <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold pt-4 border-t border-gray-50 uppercase tracking-widest">
          <span className="flex items-center gap-1.5"><User size={14} className="text-gray-300" /> {article.author}</span>
          <span className="flex items-center gap-1.5"><Clock size={14} className="text-gray-300" /> {article.date}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
