
import React from 'react';
import { NewsArticle, CATEGORIES } from '../types';
import NewsCard from '../components/NewsCard';
import { TrendingUp, Award, Zap } from 'lucide-react';

interface HomeProps {
  articles: NewsArticle[];
}

const Home: React.FC<HomeProps> = ({ articles }) => {
  const featured = articles.find(a => a.isFeatured) || articles[0];
  const trending = articles.slice(1, 5);
  const others = articles.slice(5);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breaking News Ticker */}
      <div className="bg-white border-l-4 border-red-600 p-3 mb-8 shadow-sm flex items-center gap-4 overflow-hidden">
        <span className="bg-red-600 text-white px-3 py-1 text-xs font-bold uppercase shrink-0 italic animate-pulse">Breaking News</span>
        <div className="text-sm font-semibold text-gray-800 whitespace-nowrap marquee">
          {articles[0]?.title} • {articles[1]?.title} • {articles[2]?.title}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-12">
          {/* Hero Section */}
          <section>
            {featured && <NewsCard article={featured} layout="hero" />}
          </section>

          {/* Grid Layout Section */}
          <section>
            <div className="flex items-center justify-between border-b-2 border-gray-900 mb-6 pb-2">
              <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-2">
                <Zap className="text-red-600" /> Latest Stories
              </h2>
              <div className="flex gap-4 text-xs font-bold text-gray-500 uppercase">
                {CATEGORIES.slice(0, 4).map(cat => (
                  <button key={cat} className="hover:text-red-600 transition-colors">{cat}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {others.length > 0 ? (
                others.map(article => (
                  <NewsCard key={article.id} article={article} />
                ))
              ) : (
                <div className="col-span-2 text-center py-20 text-gray-400 bg-white rounded-xl border border-dashed border-gray-300">
                  <p>More stories coming soon...</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          {/* Trending/Popular Sidebar */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold uppercase mb-6 flex items-center gap-2 border-b border-gray-100 pb-2">
              <TrendingUp className="text-blue-600" /> Popular
            </h2>
            <div className="space-y-6">
              {trending.map((article, idx) => (
                <div key={article.id} className="flex gap-4 group cursor-pointer">
                  <span className="text-3xl font-black text-gray-100 group-hover:text-red-600 transition-colors italic leading-none">{idx + 1}</span>
                  <div>
                    <span className="text-[10px] font-bold text-red-600 uppercase mb-1 block">{article.category}</span>
                    <h4 className="font-bold news-title group-hover:text-red-600 transition-colors leading-tight">
                      {article.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Advertisement/Placeholder */}
          <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center text-gray-400 font-bold uppercase text-sm tracking-widest">
            Advertisement
          </div>

          {/* Newsletter */}
          <div className="bg-blue-900 p-8 rounded-xl text-white">
            <h3 className="text-xl font-bold mb-4 news-title">Get Local News to Your Inbox</h3>
            <p className="text-sm text-blue-100 mb-6">Subscribe to our newsletter for daily updates on global happenings.</p>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full bg-blue-800 border-none rounded p-3 mb-4 text-white placeholder-blue-300 text-sm focus:ring-2 focus:ring-red-500"
            />
            <button className="w-full bg-red-600 hover:bg-red-700 transition-colors text-white font-bold py-3 rounded text-sm uppercase">
              Subscribe
            </button>
          </div>

          {/* Categories Sidebar */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold uppercase mb-4 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Award className="text-yellow-500" /> Categories
            </h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button key={cat} className="px-3 py-1 bg-gray-50 hover:bg-red-50 hover:text-red-600 rounded text-xs font-semibold text-gray-600 transition-all border border-gray-100">
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
