
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import Admin from './pages/Admin';
import { NewsArticle } from './types';
import { Plus, ArrowLeft } from 'lucide-react';

const INITIAL_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: 'Future Cities: Designing Urban Spaces for the Next Century',
    content: 'Urban planners and architects are reimagining how cities will look in 2050, focusing on sustainability and AI integration. The new "Green Spine" initiative aims to replace traditional highways with multi-level parks.',
    summary: 'A look into how tomorrow\'s metropolises will use technology and nature to combat climate change.',
    category: 'Technology',
    author: 'Elena Vance',
    date: 'Oct 24, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1200',
    isFeatured: true
  },
  {
    id: '2',
    title: 'Global Markets React to New Economic Policies',
    content: 'Stock exchanges around the world saw significant shifts today as major powers announced sweeping changes to trade regulations. Analysts predict a volatile quarter ahead for emerging markets.',
    category: 'Business',
    author: 'Mark Sterling',
    date: 'Oct 23, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1611974714024-4607a50d6c2d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Mars Colony 2030: The First Permanent Habitats',
    content: 'Space agencies have unveiled plans for the first self-sustaining modules on the Martian surface. These structures will use recycled regolith to protect colonists from radiation.',
    category: 'Technology',
    author: 'Sarah Chen',
    date: 'Oct 22, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Championship Finals: A Historic Night for Local Sports',
    content: 'The intense rivalry reached its peak last night in a sold-out stadium, featuring a historic comeback in the final minutes that left fans breathless.',
    category: 'Sports',
    author: 'James Gordon',
    date: 'Oct 22, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    title: 'The Rise of Sustainable Fashion in Paris',
    content: 'Designers at Paris Fashion Week are turning to lab-grown silk and recycled ocean plastics to create the next generation of luxury couture.',
    category: 'Entertainment',
    author: 'Chloe Dupont',
    date: 'Oct 21, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1539109132381-3151b4a4ae6d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    title: 'AI Ethics: The Debate Over Synthetic Consciousness',
    content: 'Leading philosophers and engineers gathered at the Global Tech Summit to discuss the legal and moral implications of advanced AI models.',
    category: 'Technology',
    author: 'Dr. Alan Turing II',
    date: 'Oct 21, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '7',
    title: 'Deep Sea Exploration Reveals Unknown Species',
    content: 'A marine biology expedition in the Mariana Trench has successfully filmed several species of bioluminescent organisms never before seen by human eyes.',
    category: 'General',
    author: 'Marina Blue',
    date: 'Oct 20, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '8',
    title: 'Renewable Energy: Solar Efficiency Hits Record High',
    content: 'Scientists have developed a new perovskite solar cell that achieves over 30% efficiency, promising cheaper and more accessible energy for all.',
    category: 'Business',
    author: 'Ray Sun',
    date: 'Oct 20, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '9',
    title: 'Mental Wellness: The Benefits of Digital Detox',
    content: 'A new study highlights how disconnecting from social media for just one hour a day can significantly reduce cortisol levels and improve sleep quality.',
    category: 'General',
    author: 'Lily Peace',
    date: 'Oct 19, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '10',
    title: 'Political Shifts in Southeast Asia: What to Watch',
    content: 'As elections approach, several nations are seeing a rise in youth-led political movements that are reshaping domestic and foreign policy.',
    category: 'Politics',
    author: 'Arjun Gupta',
    date: 'Oct 19, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&q=80&w=800'
  }
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'admin'>('home');
  const [articles, setArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('newsup_articles');
    if (saved) {
      setArticles(JSON.parse(saved));
    } else {
      setArticles(INITIAL_NEWS);
    }
  }, []);

  useEffect(() => {
    if (articles.length > 0) {
      localStorage.setItem('newsup_articles', JSON.stringify(articles));
    }
  }, [articles]);

  const handleAddArticle = (article: NewsArticle) => {
    setArticles(prev => {
      const updated = article.isFeatured 
        ? prev.map(a => ({ ...a, isFeatured: false })) 
        : prev;
      return [article, ...updated];
    });
    setCurrentPage('home');
  };

  const handleUpdateArticle = (updatedArticle: NewsArticle) => {
    setArticles(prev => {
      let list = prev;
      if (updatedArticle.isFeatured) {
        list = prev.map(a => ({ ...a, isFeatured: false }));
      }
      return list.map(a => (a.id === updatedArticle.id ? updatedArticle : a));
    });
    setCurrentPage('home');
  };

  const handleDeleteArticle = (id: string) => {
    if (window.confirm("Are you sure you want to delete this article?")) {
      setArticles(prev => prev.filter(a => a.id !== id));
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      <div className="flex-grow">
        {currentPage === 'home' ? (
          <Home articles={articles} />
        ) : (
          <Admin 
            articles={articles} 
            onAdd={handleAddArticle} 
            onUpdate={handleUpdateArticle}
            onDelete={handleDeleteArticle}
            onNavigateBack={() => setCurrentPage('home')}
          />
        )}
      </div>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold news-title mb-4 uppercase tracking-tighter">NEWSUP <span className="text-red-600">PRO</span></h2>
            <p className="text-gray-400 text-sm max-w-sm">Global News, Locally Driven. The ultimate template for modern journalists.</p>
          </div>
          <div>
            <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-red-600">Categories</h3>
            <ul className="text-gray-400 text-xs space-y-2 uppercase font-semibold">
              <li className="hover:text-white cursor-pointer transition-colors">Politics</li>
              <li className="hover:text-white cursor-pointer transition-colors">Technology</li>
              <li className="hover:text-white cursor-pointer transition-colors">Economy</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-red-600">Connect</h3>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-red-600 cursor-pointer">FB</div>
              <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-red-600 cursor-pointer">TW</div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-[10px] text-gray-500 font-bold uppercase tracking-widest">
          &copy; {new Date().getFullYear()} NewsUp Pro • All Rights Reserved
        </div>
      </footer>

      <div className="fixed bottom-6 right-6 lg:hidden z-50">
        <button 
          onClick={() => setCurrentPage(currentPage === 'home' ? 'admin' : 'home')}
          className="bg-red-600 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform"
        >
          {currentPage === 'home' ? <Plus size={24} /> : <ArrowLeft size={24} />}
        </button>
      </div>
    </div>
  );
};

export default App;
