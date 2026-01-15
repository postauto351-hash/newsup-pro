
import React, { useState, useRef } from 'react';
import { NewsArticle, CATEGORIES, Category } from '../types';
import { Plus, Trash2, Edit3, Image as ImageIcon, Wand2, ArrowLeft, X, Upload, ClipboardPaste, Eye, CheckCircle2 } from 'lucide-react';
import { summarizeNews } from '../services/geminiService';

interface AdminProps {
  articles: NewsArticle[];
  onAdd: (article: NewsArticle) => void;
  onUpdate: (article: NewsArticle) => void;
  onDelete: (id: string) => void;
  onNavigateBack: () => void;
}

const Admin: React.FC<AdminProps> = ({ articles, onAdd, onUpdate, onDelete, onNavigateBack }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Fix: Added summary to initial form state to track AI-generated summaries and ensured types match NewsArticle
  const initialFormState = {
    title: '',
    content: '',
    summary: '',
    category: 'General' as Category,
    author: 'Reporter',
    imageUrl: '',
    isFeatured: false
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 3 * 1024 * 1024) {
        alert("Image is too large. Please keep it under 3MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadstart = () => setUploadSuccess(false);
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
        setUploadSuccess(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasteContent = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setFormData(prev => ({ ...prev, content: prev.content + "\n" + text }));
    } catch (err) {
      alert("Please paste using your device's long-press or Ctrl+V.");
    }
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setEditingId(null);
    setIsFormOpen(false);
    setUploadSuccess(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.imageUrl) {
      alert("Please select a featured image.");
      return;
    }
    if (editingId) {
      onUpdate({
        ...formData,
        id: editingId,
        date: articles.find(a => a.id === editingId)?.date || new Date().toLocaleDateString(),
      });
    } else {
      onAdd({
        ...formData,
        id: Date.now().toString(),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      });
    }
    resetForm();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-6">
          <button onClick={onNavigateBack} className="p-3 bg-white shadow-sm rounded-full text-gray-400 hover:text-red-600 transition-all border border-gray-100">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-4xl font-black text-gray-900 news-title tracking-tight">Console</h2>
        </div>
        <button 
          onClick={() => { if (isFormOpen) resetForm(); else setIsFormOpen(true); }}
          className={`flex items-center gap-2 ${isFormOpen ? 'bg-gray-100 text-gray-500' : 'bg-red-600 text-white shadow-lg shadow-red-200'} px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all`}
        >
          {isFormOpen ? <X size={16} /> : <Plus size={16} />}
          {isFormOpen ? 'Cancel' : 'New Story'}
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white p-10 rounded-[2rem] shadow-2xl border border-gray-100 mb-16 animate-in slide-in-from-bottom duration-500 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-red-600"></div>
          <h3 className="text-2xl font-black mb-10 flex items-center gap-3 news-title uppercase tracking-tight">
            <Edit3 className="text-red-600" /> {editingId ? 'Refine Story' : 'Draft News'}
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 gap-10">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Headline</label>
                <input 
                  required
                  value={formData.title}
                  onChange={e => setFormData(p => ({...p, title: e.target.value}))}
                  className="w-full border-b-2 border-gray-100 p-2 focus:border-red-600 outline-none transition-all font-black text-3xl placeholder-gray-200"
                  placeholder="The next big headline..."
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Desk</label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData(p => ({...p, category: e.target.value as Category}))}
                    className="w-full border-b-2 border-gray-100 p-2 bg-transparent focus:border-red-600 outline-none font-bold text-lg"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Author</label>
                  <input 
                    value={formData.author}
                    onChange={e => setFormData(p => ({...p, author: e.target.value}))}
                    className="w-full border-b-2 border-gray-100 p-2 font-bold text-lg"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Hero Asset</label>
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`relative border-2 border-dashed ${uploadSuccess ? 'border-green-400 bg-green-50' : 'border-gray-200 bg-gray-50'} rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-red-400 transition-all overflow-hidden group`}
                >
                  {formData.imageUrl ? (
                    <>
                      <img src={formData.imageUrl} className="absolute inset-0 w-full h-full object-cover" alt="Selected" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Upload className="text-white" size={32} />
                      </div>
                    </>
                  ) : (
                    <>
                      <Upload className="text-gray-300 mb-4" size={40} />
                      <span className="text-gray-500 font-black text-xs uppercase tracking-widest">Select Visual Asset</span>
                    </>
                  )}
                  {uploadSuccess && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white p-1 rounded-full">
                      <CheckCircle2 size={16} />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Article Body</label>
                  <div className="flex gap-2">
                    <button type="button" onClick={handlePasteContent} className="text-[9px] bg-gray-100 px-4 py-1.5 rounded-full font-black uppercase hover:bg-gray-200">
                      <ClipboardPaste size={10} className="inline mr-1" /> Paste
                    </button>
                    {/* Fix: Implemented logic for AI summary generation and updated button state */}
                    <button 
                      type="button" 
                      disabled={isLoadingSummary}
                      onClick={async () => {
                        if (!formData.title || !formData.content) return;
                        setIsLoadingSummary(true);
                        const summary = await summarizeNews(formData.title, formData.content);
                        setFormData(prev => ({ ...prev, summary }));
                        setIsLoadingSummary(false);
                      }} 
                      className="text-[9px] bg-red-50 text-red-600 px-4 py-1.5 rounded-full font-black uppercase hover:bg-red-100 disabled:opacity-50"
                    >
                      <Wand2 size={10} className="inline mr-1" /> {isLoadingSummary ? 'Analyzing...' : 'AI Clean'}
                    </button>
                  </div>
                </div>
                <textarea 
                  required
                  value={formData.content}
                  onChange={e => setFormData(p => ({...p, content: e.target.value}))}
                  className="w-full border-2 border-gray-50 rounded-2xl p-8 h-80 focus:border-red-600 outline-none transition-all leading-relaxed font-serif text-lg text-gray-700 bg-gray-50/30"
                  placeholder="The story unfolds here..."
                ></textarea>
                {formData.summary && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Wand2 size={12} /> AI Generated Summary
                    </p>
                    <p className="text-sm text-blue-800 font-medium leading-relaxed italic">{formData.summary}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-4 p-4 bg-red-50 rounded-2xl">
                <input type="checkbox" id="feat" checked={formData.isFeatured} onChange={e => setFormData(p => ({...p, isFeatured: e.target.checked}))} className="w-5 h-5 text-red-600 rounded focus:ring-0" />
                <label htmlFor="feat" className="text-xs font-black text-red-800 uppercase tracking-widest cursor-pointer">Set as Lead Editorial Story</label>
              </div>

              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-6 rounded-2xl shadow-xl shadow-red-100 transition-all uppercase tracking-[0.3em] text-sm flex items-center justify-center gap-3">
                <Eye size={18} /> {editingId ? 'Update Feed' : 'Launch Headline'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 border-b border-gray-100 pb-2">Active Feed Control</h4>
        {articles.map(article => (
          <div key={article.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-red-200 transition-all">
            <div className="flex items-center gap-5">
              <img src={article.imageUrl} className="w-20 h-16 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all" />
              <div>
                <h5 className="font-black text-gray-900 group-hover:text-red-600 transition-colors leading-tight text-lg">{article.title}</h5>
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">{article.category} • {article.date}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {/* Fix: Explicitly mapped article properties to formData state to resolve type mismatch and extra property errors */}
              <button 
                onClick={() => { 
                  setEditingId(article.id); 
                  setFormData({
                    title: article.title,
                    content: article.content,
                    summary: article.summary || '',
                    category: article.category,
                    author: article.author,
                    imageUrl: article.imageUrl,
                    isFeatured: article.isFeatured || false
                  }); 
                  setIsFormOpen(true); 
                }} 
                className="p-3 text-gray-300 hover:text-blue-500 transition-colors"
              >
                <Edit3 size={18} />
              </button>
              <button onClick={() => onDelete(article.id)} className="p-3 text-gray-300 hover:text-red-500 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;