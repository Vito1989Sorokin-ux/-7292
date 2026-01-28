
import React, { useState, useEffect, useMemo } from 'react';
import { 
  PlusCircle, Search, X, Camera, Trash2, Edit3, Package, 
  Weight, ArrowUpDown, LayoutGrid, Maximize, List, ArrowUp, ChevronDown,
  ShoppingCart, Filter
} from 'lucide-react';

interface Ad {
  id: number;
  title: string;
  price: number;
  weight: string;
  imageUrl: string;
  category: string;
  createdAt: number;
}

const CATEGORIES = ["Все", "Овощи", "Фрукты", "Мясо", "Молоко", "Напитки", "Бакалея", "Сладости"];
const SORT_OPTIONS = [
  { label: "Сначала новые", value: "newest" },
  { label: "Дешевле", value: "price_asc" },
  { label: "Дороже", value: "price_desc" }
];

const INITIAL_SAMPLES: Ad[] = [
  { id: 1, title: "Томаты Черри", price: 180, weight: "250г", category: "Овощи", imageUrl: "https://images.unsplash.com/photo-1546097759-47bd99d434fd?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 1000 },
  { id: 2, title: "Молоко Отборное", price: 95, weight: "930мл", category: "Молоко", imageUrl: "https://images.unsplash.com/photo-1550583724-125581cc255b?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 2000 },
  { id: 3, title: "Стейк Рибай", price: 850, weight: "400г", category: "Мясо", imageUrl: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 3000 },
  { id: 4, title: "Яблоки Гренни", price: 120, weight: "1кг", category: "Фрукты", imageUrl: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 4000 },
  { id: 5, title: "Апельсиновый сок", price: 150, weight: "1л", category: "Напитки", imageUrl: "https://images.unsplash.com/photo-1621506289937-4014d7939900?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 5000 },
  { id: 6, title: "Макароны твердых сортов", price: 75, weight: "450г", category: "Бакалея", imageUrl: "https://images.unsplash.com/photo-1551462147-ff29053fad14?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 6000 },
  { id: 7, title: "Шоколад темный", price: 110, weight: "90г", category: "Сладости", imageUrl: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 7000 },
  { id: 8, title: "Огурцы короткоплодные", price: 140, weight: "600г", category: "Овощи", imageUrl: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 8000 },
  { id: 9, title: "Куриное филе", price: 340, weight: "800г", category: "Мясо", imageUrl: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 9000 },
  { id: 10, title: "Бананы Эквадор", price: 135, weight: "1кг", category: "Фрукты", imageUrl: "https://images.unsplash.com/photo-1603833665858-e81b1c7e4460?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 10000 },
  { id: 11, title: "Творог 5%", price: 85, weight: "200г", category: "Молоко", imageUrl: "https://images.unsplash.com/photo-1559181567-c3190cb9959b?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 11000 },
  { id: 12, title: "Минеральная вода", price: 45, weight: "1.5л", category: "Напитки", imageUrl: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 12000 },
  { id: 13, title: "Рис Жасмин", price: 130, weight: "900г", category: "Бакалея", imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 13000 },
  { id: 14, title: "Печенье Овсяное", price: 90, weight: "300г", category: "Сладости", imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 14000 },
  { id: 15, title: "Перец болгарский", price: 210, weight: "500г", category: "Овощи", imageUrl: "https://images.unsplash.com/photo-1563513123395-66c8d28f66a7?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 15000 },
  { id: 16, title: "Виноград Кишмиш", price: 190, weight: "500г", category: "Фрукты", imageUrl: "https://images.unsplash.com/photo-1537640538966-79f369b41f8f?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 16000 },
  { id: 17, title: "Йогурт натуральный", price: 60, weight: "125г", category: "Молоко", imageUrl: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 17000 },
  { id: 18, title: "Чай черный", price: 240, weight: "100г", category: "Бакалея", imageUrl: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 18000 },
  { id: 19, title: "Мед липовый", price: 420, weight: "500г", category: "Сладости", imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 19000 },
  { id: 20, title: "Говядина вырезка", price: 980, weight: "1кг", category: "Мясо", imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400", createdAt: Date.now() - 20000 },
];

const AdCard = ({ ad, onEdit, onDelete, gridCols }: { ad: Ad, onEdit: (ad: Ad) => void, onDelete: (id: number) => void, gridCols: number }) => {
  return (
    <div className={`bg-white rounded-[24px] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden group border border-slate-100 flex flex-col h-full ring-1 ring-slate-900/5 ${gridCols === 1 ? 'sm:flex-row sm:max-h-64' : ''}`}>
      <div className={`overflow-hidden relative flex-shrink-0 ${gridCols === 1 ? 'w-full sm:w-64 h-56 sm:h-auto' : 'h-52'}`}>
        <img 
          src={ad.imageUrl || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=400&auto=format&fit=crop"} 
          alt={ad.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <div className="absolute top-3 right-3 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button onClick={() => onEdit(ad)} className="p-2.5 bg-white/95 backdrop-blur rounded-xl text-slate-700 hover:bg-green-600 hover:text-white shadow-xl ring-1 ring-slate-200">
            <Edit3 size={18} />
          </button>
          <button onClick={() => onDelete(ad.id)} className="p-2.5 bg-white/95 backdrop-blur rounded-xl text-red-500 hover:bg-red-600 hover:text-white shadow-xl ring-1 ring-slate-200">
            <Trash2 size={18} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-white/90 backdrop-blur text-green-700 text-[10px] rounded-lg font-black uppercase tracking-widest shadow-sm ring-1 ring-slate-200/50">
          {ad.category}
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start gap-3 mb-2">
          <h3 className="text-lg font-extrabold text-slate-900 line-clamp-2 leading-snug group-hover:text-green-600 transition-colors">{ad.title}</h3>
          <span className="text-green-600 font-black text-xl tracking-tight whitespace-nowrap">{ad.price} ₽</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500 font-bold mb-4">
          <Weight size={14} className="text-slate-400" />
          <span>{ad.weight}</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-5 border-t border-slate-50">
           <span className="text-[10px] text-slate-400 font-black uppercase tracking-tighter opacity-50">#{ad.id % 10000}</span>
           <button className="flex items-center gap-2 text-[11px] font-black text-green-600 hover:text-green-700 transition-all uppercase tracking-widest bg-green-50 px-3 py-2 rounded-xl active:scale-95">
             <ShoppingCart size={14} />
             Купить
           </button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [ads, setAds] = useState<Ad[]>(() => {
    const saved = localStorage.getItem('grocery_market_v2');
    return saved ? JSON.parse(saved) : INITIAL_SAMPLES;
  });

  useEffect(() => {
    localStorage.setItem('grocery_market_v2', JSON.stringify(ads));
  }, [ads]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAd, setEditingAd] = useState<Ad | null>(null);
  const [formData, setFormData] = useState({ title: '', price: '', weight: '', imageUrl: '', category: 'Другое' });
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCat, setFilterCat] = useState('Все');
  const [sortType, setSortType] = useState('newest');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [gridCols, setGridCols] = useState(4);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const processedAds = useMemo(() => {
    return ads
      .filter(ad => ad.title.toLowerCase().includes(searchQuery.toLowerCase()))
      .filter(ad => filterCat === 'Все' || ad.category === filterCat)
      .filter(ad => !priceRange.min || ad.price >= Number(priceRange.min))
      .filter(ad => !priceRange.max || ad.price <= Number(priceRange.max))
      .sort((a, b) => {
        if (sortType === 'newest') return b.createdAt - a.createdAt;
        if (sortType === 'price_asc') return a.price - b.price;
        if (sortType === 'price_desc') return b.price - a.price;
        return 0;
      });
  }, [ads, searchQuery, filterCat, priceRange, sortType]);

  const handleOpenModal = (ad?: Ad) => {
    if (ad) {
      setEditingAd(ad);
      setFormData({ title: ad.title, price: ad.price.toString(), weight: ad.weight, imageUrl: ad.imageUrl, category: ad.category });
    } else {
      setEditingAd(null);
      setFormData({ title: '', price: '', weight: '', imageUrl: '', category: 'Овощи' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(formData.price) || 0;
    if (editingAd) {
      setAds(prev => prev.map(a => a.id === editingAd.id ? { ...a, ...formData, price: priceNum } : a));
    } else {
      setAds([{ ...formData, id: Date.now(), price: priceNum, createdAt: Date.now() }, ...ads]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    if (confirm('Удалить этот товар?')) setAds(prev => prev.filter(a => a.id !== id));
  };

  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 text-slate-900 font-sans selection:bg-green-100 selection:text-green-800">
      <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-40 px-6">
        <div className="container mx-auto h-24 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-2xl font-black text-green-600 tracking-tighter group cursor-pointer">
            <div className="p-2.5 bg-green-600 rounded-2xl text-white shadow-xl shadow-green-200 group-hover:scale-110 transition-transform">
              <Package size={28} strokeWidth={2.5} />
            </div>
            <span className="hidden sm:inline">GROCERY</span>
          </div>
          <div className="flex-1 max-w-2xl relative group">
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Поиск свежих продуктов..." 
              className="w-full bg-slate-100/80 border-2 border-transparent focus:border-green-500/30 focus:bg-white focus:ring-8 focus:ring-green-500/5 rounded-2xl py-4 pl-14 pr-6 transition-all duration-300 outline-none text-slate-700 font-medium"
            />
            <Search className="absolute left-5 top-4.5 text-slate-400 group-focus-within:text-green-500 transition-colors" size={22} />
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2.5 bg-slate-900 hover:bg-green-600 text-white px-7 py-4 rounded-2xl font-black transition-all shadow-2xl shadow-slate-200 active:scale-95 shrink-0"
          >
            <PlusCircle size={22} />
            <span className="hidden lg:inline uppercase tracking-widest text-[11px]">Продать продукт</span>
          </button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 flex-1 max-w-7xl">
        {/* CONTROL PANEL */}
        <div className="bg-white p-8 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 mb-12 space-y-8">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8">
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide no-scrollbar -mx-2 px-2">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFilterCat(cat)}
                  className={`px-6 py-3 rounded-2xl text-[13px] font-black whitespace-nowrap transition-all duration-500 uppercase tracking-wider ${filterCat === cat ? 'bg-green-600 text-white shadow-xl shadow-green-200 scale-105' : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-4 shrink-0 bg-slate-50 p-1.5 rounded-[20px] border border-slate-100">
               <button onClick={() => setGridCols(1)} className={`p-2.5 rounded-xl transition-all duration-300 ${gridCols === 1 ? 'bg-white shadow-lg text-green-600 scale-105' : 'text-slate-400 hover:text-slate-600'}`}><List size={22}/></button>
               <button onClick={() => setGridCols(2)} className={`p-2.5 rounded-xl transition-all duration-300 ${gridCols === 2 ? 'bg-white shadow-lg text-green-600 scale-105' : 'text-slate-400 hover:text-slate-600'}`}><Maximize size={22}/></button>
               <button onClick={() => setGridCols(4)} className={`p-2.5 rounded-xl transition-all duration-300 ${gridCols === 4 ? 'bg-white shadow-lg text-green-600 scale-105' : 'text-slate-400 hover:text-slate-600'}`}><LayoutGrid size={22}/></button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-10 pt-8 border-t border-slate-100">
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl">
                <Filter size={16} className="text-slate-400 ml-1" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mr-2">Цена:</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <span className="absolute left-3 top-3.5 text-[10px] text-slate-400 font-bold uppercase">От</span>
                  <input type="number" value={priceRange.min} onChange={e => setPriceRange(prev => ({...prev, min: e.target.value}))} className="w-28 bg-slate-50 border-2 border-transparent focus:border-green-500/20 focus:bg-white rounded-xl text-sm p-3.5 pl-8 outline-none transition-all font-bold" />
                </div>
                <div className="w-4 h-[2px] bg-slate-200"></div>
                <div className="relative">
                  <span className="absolute left-3 top-3.5 text-[10px] text-slate-400 font-bold uppercase">До</span>
                  <input type="number" value={priceRange.max} onChange={e => setPriceRange(prev => ({...prev, max: e.target.value}))} className="w-28 bg-slate-50 border-2 border-transparent focus:border-green-500/20 focus:bg-white rounded-xl text-sm p-3.5 pl-8 outline-none transition-all font-bold" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5 ml-auto">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Сортировать:</span>
              <div className="relative">
                <select 
                  value={sortType} 
                  onChange={e => setSortType(e.target.value)} 
                  className="bg-slate-50 border-2 border-transparent focus:border-green-500/20 focus:bg-white rounded-xl text-[13px] p-4 pr-12 outline-none appearance-none cursor-pointer font-black text-slate-800 min-w-[220px] shadow-sm transition-all"
                >
                  {SORT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                <ChevronDown size={18} className="absolute right-4 top-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {processedAds.length > 0 ? (
          <div className={`grid ${gridClasses[gridCols as keyof typeof gridClasses]} gap-8 animate-in fade-in slide-in-from-bottom-6 duration-700`}>
            {processedAds.map(ad => (
              <AdCard key={ad.id} ad={ad} onEdit={handleOpenModal} onDelete={handleDelete} gridCols={gridCols} />
            ))}
          </div>
        ) : (
          <div className="text-center py-40 bg-white rounded-[60px] border-2 border-dashed border-slate-200 shadow-inner">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
              <Package className="text-slate-300" size={48} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Ничего не найдено</h2>
            <p className="text-slate-400 mt-4 max-w-sm mx-auto font-medium text-lg leading-relaxed">Попробуйте смягчить фильтры или сбросить поисковый запрос</p>
            <button 
              onClick={() => {setFilterCat('Все'); setSearchQuery(''); setPriceRange({min:'', max:''})}} 
              className="mt-10 bg-green-50 text-green-700 px-8 py-3.5 rounded-2xl font-black hover:bg-green-100 transition-colors uppercase tracking-widest text-xs"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-xl animate-in fade-in duration-500">
          <div className="bg-white rounded-[48px] shadow-3xl w-full max-w-xl overflow-hidden flex flex-col animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white/20">
            <div className="flex items-center justify-between p-10 border-b border-slate-50">
              <div className="flex items-center gap-4">
                 <div className="w-14 h-14 bg-green-50 rounded-[20px] flex items-center justify-center text-green-600 shadow-inner">
                    <Edit3 size={28} strokeWidth={2.5}/>
                 </div>
                 <div>
                    <h2 className="text-2xl font-black tracking-tight">{editingAd ? 'Изменить товар' : 'Новое объявление'}</h2>
                    <p className="text-slate-400 text-sm font-bold">Заполните детали о продукте</p>
                 </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="bg-slate-100 p-3.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-all active:scale-90"><X size={28} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-8 overflow-y-auto max-h-[70vh] no-scrollbar">
              <div className="space-y-6">
                <div>
                  <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">Название продукта</label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="Напр. Спелый Тайский Манго" className="w-full border-2 border-slate-100 rounded-[22px] p-5 focus:ring-8 focus:ring-green-500/5 focus:border-green-500/30 bg-slate-50/50 outline-none transition-all font-bold text-slate-700" />
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">Цена (₽)</label>
                    <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="0" className="w-full border-2 border-slate-100 rounded-[22px] p-5 focus:ring-8 focus:ring-green-500/5 focus:border-green-500/30 bg-slate-50/50 outline-none transition-all font-bold text-slate-700" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">Вес / Объем</label>
                    <input required type="text" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} placeholder="1 кг / 500г" className="w-full border-2 border-slate-100 rounded-[22px] p-5 focus:ring-8 focus:ring-green-500/5 focus:border-green-500/30 bg-slate-50/50 outline-none transition-all font-bold text-slate-700" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">Категория</label>
                  <div className="relative">
                    <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full border-2 border-slate-100 rounded-[22px] p-5 focus:ring-8 focus:ring-green-500/5 focus:border-green-500/30 bg-slate-50/50 outline-none transition-all appearance-none font-bold text-slate-700">
                      {CATEGORIES.filter(c => c !== 'Все').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown size={20} className="absolute right-5 top-5 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">Ссылка на фото (URL)</label>
                  <div className="relative">
                    <input type="url" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} placeholder="https://unsplash.com/..." className="w-full border-2 border-slate-100 rounded-[22px] p-5 pl-14 focus:ring-8 focus:ring-green-500/5 focus:border-green-500/30 bg-slate-50/50 outline-none transition-all font-bold text-slate-700" />
                    <Camera className="absolute left-5 top-5 text-slate-400" size={24} />
                  </div>
                </div>
              </div>
              <button type="submit" className="w-full bg-green-600 hover:bg-slate-900 text-white font-black py-6 rounded-[28px] transition-all text-xl shadow-2xl shadow-green-100 active:scale-[0.98] mt-6 uppercase tracking-widest text-[14px]">
                {editingAd ? 'Сохранить изменения' : 'Разместить на полке'}
              </button>
            </form>
          </div>
        </div>
      )}

      {showScrollTop && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-10 right-10 p-5 bg-white text-green-600 rounded-[24px] shadow-2xl border border-slate-100 hover:-translate-y-2 transition-all active:scale-95 z-40 group ring-4 ring-green-500/5"
        >
          <ArrowUp size={28} className="group-hover:animate-bounce" />
        </button>
      )}

      <footer className="bg-white border-t border-slate-100 py-20 mt-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <div className="flex items-center gap-4 text-2xl font-black text-green-600 opacity-80">
              <Package size={32} />
              <span className="tracking-tighter">GROCERY MARKET</span>
            </div>
            <div className="flex flex-wrap justify-center gap-12 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
              <a href="#" className="hover:text-green-600 transition-colors">Поддержка</a>
              <a href="#" className="hover:text-green-600 transition-colors">Правила</a>
              <a href="#" className="hover:text-green-600 transition-colors">Партнерам</a>
              <a href="#" className="hover:text-green-600 transition-colors">Блог</a>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] font-black">
              © 2024 MVP GROCERY BOARD • LOCALSTORAGE ENABLED
            </p>
            <div className="flex items-center gap-6 text-[10px] text-slate-300 font-bold uppercase tracking-widest">
                <span>React 19</span>
                <span>Tailwind CSS</span>
                <span>Lucide Icons</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
