import React, { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
  ChevronRight,
  CreditCard,
  Facebook,
  Gift,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Package,
  Search,
  ShoppingBag,
  Smartphone,
  Twitter,
  User,
  X,
  Youtube,
} from 'lucide-react';

type Product = {
  name: string;
  price: string;
  category: string;
  image: string;
};

const categories = ['Women', 'Men', 'Girls', 'Boys', 'Toddler', 'Baby'];

const products: Product[] = [
  {
    name: 'Linen Blend Shirt',
    price: '$59.95',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=500&auto=format&fit=crop&q=60',
  },
  {
    name: 'High Rise Wide-Leg Pants',
    price: '$79.95',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=500&auto=format&fit=crop&q=60',
  },
  {
    name: 'Cotton Modal Tee',
    price: '$29.95',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop&q=60',
  },
  {
    name: 'Denim Cutoff Shorts',
    price: '$49.95',
    category: 'Girls',
    image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500&auto=format&fit=crop&q=60',
  },
];

const modalCopy: Record<string, string> = {
  store: 'Store locator is ready. Search by ZIP code or city to find nearby Gap stores and pickup options.',
  gifts: 'Gift cards can be sent by email or shipped as a physical card.',
  account: 'Account panel is ready for sign in, order history, saved items, and rewards.',
  privacy: 'Privacy policy, terms, and data preferences are available from this panel.',
  story: 'The Get Blue story supports clean water access through Water.org with selected Gap purchases.',
  credit: 'Encore Credit Card application and reward details are available here.',
  app: 'App download panel is ready. Add your QR code or app store buttons here.',
  support: 'Customer support tools are ready: shipping, returns, order tracking, and size guides.',
};

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [modal, setModal] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const [email, setEmail] = useState('');

  const filteredProducts = useMemo(() => {
    const byCategory =
      activeCategory === 'All' ? products : products.filter((product) => product.category === activeCategory);
    const term = searchTerm.trim().toLowerCase();

    if (!term) {
      return byCategory;
    }

    return byCategory.filter((product) =>
      `${product.name} ${product.category} ${product.price}`.toLowerCase().includes(term),
    );
  }, [activeCategory, searchTerm]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectCategory = (category: string) => {
    setActiveCategory(category);
    setIsMobileMenuOpen(false);
    scrollToSection('new-arrivals');
    showToast(`${category} styles loaded`);
  };

  const shopCollection = (category = 'All') => {
    setActiveCategory(category);
    scrollToSection('new-arrivals');
    showToast(category === 'All' ? 'Showing latest styles' : `Showing ${category} styles`);
  };

  const addToCart = (productName: string) => {
    setCartCount((count) => count + 1);
    showToast(`${productName} added to bag`);
  };

  const submitEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      showToast('Please enter a valid email address');
      return;
    }

    setEmail('');
    showToast('Email signup complete');
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSearchOpen(false);
    scrollToSection('new-arrivals');
    showToast(searchTerm.trim() ? `Search results for "${searchTerm.trim()}"` : 'Showing all products');
  };

  const openBrand = (brand: string) => {
    const urls: Record<string, string> = {
      Gap: 'https://www.gap.com/',
      'Gap Factory': 'https://www.gapfactory.com/',
      'Old Navy': 'https://oldnavy.gap.com/',
      'Banana Republic': 'https://bananarepublic.gap.com/',
      Athleta: 'https://athleta.gap.com/',
    };

    window.open(urls[brand], '_blank', 'noopener,noreferrer');
  };

  const openSocial = (name: string) => {
    const urls: Record<string, string> = {
      Instagram: 'https://www.instagram.com/gap/',
      Facebook: 'https://www.facebook.com/gap',
      Twitter: 'https://x.com/Gap',
      YouTube: 'https://www.youtube.com/user/Gap',
    };

    window.open(urls[name], '_blank', 'noopener,noreferrer');
  };

  const footerAction = (label: string) => {
    if (/privacy|terms|choices|sustainability|about/i.test(label)) {
      setModal('privacy');
      return;
    }

    setModal('support');
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-900 selection:text-white pb-12 overflow-x-hidden">
      {toast && (
        <div className="fixed right-4 top-4 z-[80] flex max-w-sm items-center gap-3 bg-gray-950 px-5 py-4 text-sm font-semibold text-white shadow-2xl">
          <CheckCircle size={18} className="shrink-0 text-green-300" />
          {toast}
        </div>
      )}

      <div className="bg-gray-100 text-xs text-gray-600 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center overflow-x-auto whitespace-nowrap hide-scrollbar">
          <div className="flex space-x-6 items-center">
            {['Gap', 'Gap Factory', 'Old Navy', 'Banana Republic', 'Athleta'].map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => openBrand(brand)}
                className={`${brand === 'Gap' ? 'font-bold text-blue-900 text-sm tracking-wide' : 'hover:text-black'} transition-colors`}
              >
                {brand}
              </button>
            ))}
          </div>
          <div className="hidden md:flex space-x-6 items-center">
            <button type="button" onClick={() => setModal('store')} className="hover:text-black transition-colors underline-offset-2 hover:underline">
              Find a store
            </button>
            <button type="button" onClick={() => setModal('gifts')} className="hover:text-black transition-colors underline-offset-2 hover:underline">
              Gift Cards
            </button>
          </div>
        </div>
      </div>

      <nav className="border-b border-gray-200 sticky top-0 bg-white z-50 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center lg:hidden w-1/4">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-900 p-2 -ml-2 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-900"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
              </button>
            </div>

            <div className="flex-shrink-0 flex items-center justify-center flex-1 lg:flex-none">
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center group">
                <span className="text-5xl font-serif tracking-tighter text-blue-900 font-bold group-hover:text-blue-800 transition-colors">GAP</span>
              </button>
            </div>

            <div className="hidden lg:flex flex-1 justify-center items-center space-x-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => selectCategory(cat)}
                  className="text-[13px] uppercase tracking-widest font-semibold text-gray-900 hover:text-blue-700 transition relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-blue-700 hover:after:w-full after:transition-all after:duration-300"
                >
                  {cat}
                </button>
              ))}
              <button
                type="button"
                onClick={() => shopCollection('All')}
                className="text-[13px] uppercase tracking-widest font-semibold text-red-600 hover:text-red-700 transition relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-red-700 hover:after:w-full after:transition-all after:duration-300"
              >
                GapX
              </button>
            </div>

            <div className="flex items-center justify-end space-x-4 lg:space-x-6 w-1/4">
              <form onSubmit={submitSearch} className="relative hidden xl:block group">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search Gap"
                  className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 w-64 bg-gray-50 transition-all hover:bg-white"
                />
                <button type="submit" className="absolute left-3.5 top-3 text-gray-400 group-hover:text-gray-600 transition-colors" aria-label="Search">
                  <Search size={18} />
                </button>
              </form>
              <button type="button" onClick={() => setIsSearchOpen(true)} className="text-gray-900 hover:text-blue-700 transition xl:hidden p-2" aria-label="Open search">
                <Search size={22} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => setModal('account')} className="text-gray-900 hover:text-blue-700 transition p-2" aria-label="Open account">
                <User size={22} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => setModal('bag')} className="text-gray-900 hover:text-blue-700 transition relative p-2" aria-label="Open shopping bag">
                <ShoppingBag size={22} strokeWidth={1.5} />
                <span className="absolute top-1 right-0.5 bg-blue-900 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center ring-2 ring-white">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-xl pb-6 z-50">
            <div className="px-4 pt-6 pb-2 space-y-1">
              <form onSubmit={submitSearch} className="mb-6 relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search Gap"
                  className="w-full pl-10 pr-4 py-3.5 border border-gray-300 rounded-lg text-base focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 bg-gray-50"
                  autoFocus
                />
                <button type="submit" className="absolute left-3.5 top-4 text-gray-400" aria-label="Search">
                  <Search size={20} />
                </button>
              </form>
              {[...categories, 'GapX'].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => (category === 'GapX' ? shopCollection('All') : selectCategory(category))}
                  className={`group w-full px-3 py-4 rounded-md text-base tracking-wide font-semibold border-b border-gray-100 flex justify-between items-center ${category === 'GapX' ? 'text-red-600' : 'text-gray-900'} hover:bg-gray-50`}
                >
                  {category}
                  <ChevronRight size={18} className="text-gray-400 group-hover:text-gray-900 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main>
        <section className="relative w-full h-[85vh] min-h-[600px] bg-[#fdfaf5] overflow-hidden flex items-center justify-center mt-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-multiply"></div>
          <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-[#f1ebd9] to-transparent opacity-90 mix-blend-overlay"></div>
          <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-[#fdfaf5] to-transparent"></div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
            <span className="uppercase tracking-[0.2em] text-xs font-bold mb-6 text-gray-500">The New Standard</span>
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif text-gray-900 mb-6 tracking-tighter leading-[0.9]">
              Feel the <br />
              <span className="text-blue-900 italic font-light pr-4">linen.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-800 mb-3 font-light tracking-wide max-w-2xl">
              Easy, naturally airy sets made to keep you cool.
            </p>
            <p className="text-lg text-gray-500 mb-12 font-serif italic max-w-xl">For when it's too hot to think.</p>
            <button
              type="button"
              onClick={() => shopCollection('Women')}
              className="bg-gray-900 hover:bg-black text-white px-12 py-5 rounded-none font-bold tracking-widest transition-all uppercase text-sm group flex items-center shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Shop Sets
              <ArrowRight size={18} className="ml-3 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </section>

        <section id="new-arrivals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-28">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-10 space-y-4 md:space-y-0">
            <div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold tracking-tight text-gray-900">New arrivals</h2>
              <p className="text-gray-500 mt-2 font-light">
                {activeCategory === 'All' ? 'Fresh styles just landed for the season.' : `Fresh ${activeCategory.toLowerCase()} styles just landed.`}
              </p>
            </div>
            <button type="button" onClick={() => shopCollection('All')} className="inline-flex items-center text-sm font-bold tracking-widest uppercase text-blue-800 hover:text-blue-900 group">
              <span className="border-b-2 border-transparent group-hover:border-blue-900 pb-1 transition-all">More new arrivals</span>
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="mb-8 flex flex-wrap gap-3">
            {['All', ...categories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`border px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                  activeCategory === category ? 'border-blue-900 bg-blue-900 text-white' : 'border-gray-200 text-gray-700 hover:border-blue-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {filteredProducts.map((item) => (
              <article key={item.name} className="group flex flex-col">
                <button type="button" onClick={() => addToCart(item.name)} className="aspect-[3/4] bg-gray-100 overflow-hidden mb-4 relative text-left">
                  <img src={item.image} alt={item.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] object-center" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/60 to-transparent flex justify-center">
                    <span className="text-white text-xs font-bold tracking-widest uppercase">Quick Add</span>
                  </div>
                </button>
                <button type="button" onClick={() => setModal(item.name)} className="text-left">
                  <h3 className="text-sm lg:text-base font-semibold text-gray-900 mb-1 hover:text-blue-800 transition-colors">{item.name}</h3>
                </button>
                <p className="text-sm font-medium text-gray-600">{item.price}</p>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="border border-gray-200 bg-gray-50 px-6 py-10 text-center text-gray-600">
              No products matched your search. Clear the search or choose another category.
            </div>
          )}

          <div className="mt-12 flex justify-center sm:hidden">
            <button
              type="button"
              onClick={() => shopCollection('All')}
              className="border-2 border-gray-900 text-gray-900 px-8 py-4 w-full max-w-sm text-sm font-bold uppercase tracking-widest hover:bg-gray-900 hover:text-white transition-colors"
            >
              View All New Arrivals
            </button>
          </div>
        </section>

        <section className="bg-[#111111] text-white py-24 md:py-32 px-4 mb-2">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1 flex justify-center w-full">
              <div className="relative w-full max-w-lg aspect-square overflow-hidden p-2 bg-stone-900">
                <img src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=1000&auto=format&fit=crop" alt="Vintage football players" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000 opacity-90 hover:opacity-100" />
                <div className="absolute inset-4 border border-white/10 pointer-events-none mix-blend-overlay"></div>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex flex-col items-start px-4 md:px-0">
              <div className="mb-6 inline-block border border-white/20 px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase rounded-none text-gray-300">
                An Officially Licensed Collection
              </div>
              <div className="flex items-baseline space-x-4 mb-4">
                <h2 className="text-6xl lg:text-8xl font-sans font-black uppercase tracking-tighter leading-none text-white">FIFA</h2>
                <span className="text-4xl lg:text-6xl font-serif italic text-gray-400">Classics</span>
              </div>

              <p className="text-xl lg:text-2xl text-gray-300 font-light mb-8 border-l-2 border-blue-600 pl-6 py-2 leading-relaxed">
                A vintage-inspired collection for the historic FIFA World Cup. Designed and creative directed by Ouigi Theodore.
              </p>
              <p className="text-gray-400 mb-12 max-w-lg text-lg leading-relaxed font-light">
                Featuring a global community united by a love of the game. For every generation. <span className="font-semibold text-white">Available at Gap.</span>
              </p>

              <div className="flex flex-wrap gap-x-8 gap-y-4 mb-10">
                {['Women', 'Men', 'Kids', 'Baby & Toddler'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => shopCollection(cat === 'Kids' ? 'Girls' : cat === 'Baby & Toddler' ? 'Baby' : cat)}
                    className="text-sm font-bold uppercase tracking-widest text-gray-300 hover:text-white transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-gray-700 hover:after:bg-white after:transition-colors"
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => shopCollection('All')}
                className="bg-white hover:bg-gray-200 text-black px-12 py-5 font-bold tracking-widest uppercase text-sm group flex items-center transition-all hover:-translate-y-1 shadow-lg shadow-white/10"
              >
                Shop the Collection
                <ArrowRight size={18} className="ml-3 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        <section className="bg-[#e7eff6] py-32 px-4 overflow-hidden relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>

          <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center px-4">
            <div className="w-20 h-20 bg-blue-700 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-blue-700/30 text-white font-serif text-4xl italic ring-8 ring-white/50">g.</div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 mb-8 leading-tight max-w-4xl">
              A limited-edition capsule made to <br className="hidden md:block" />
              <span className="italic text-blue-800">wear, share,</span> and give back.
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl font-light leading-relaxed">
              With each Gap online or in-store purchase from our <strong className="font-semibold text-blue-900 bg-white/50 px-2 py-0.5 rounded">Get Blue Collection</strong>,
              Gap will donate $5 to Water.org.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => shopCollection('All')}
                className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-5 rounded-none font-bold tracking-widest transition-colors uppercase text-sm shadow-xl shadow-blue-900/20 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                Shop Get Blue Collection
              </button>
              <button
                type="button"
                onClick={() => setModal('story')}
                className="bg-transparent border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-10 py-5 rounded-none font-bold tracking-widest transition-all uppercase text-sm w-full sm:w-auto"
              >
                Explore the Story
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white pt-16 mt-0">
        <div className="border-b border-gray-200 pb-16">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 lg:divide-x divide-gray-200 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-center lg:pr-16">
              <h3 className="text-2xl font-serif font-bold mb-3 text-gray-900">Sign up for email</h3>
              <p className="text-gray-600 text-base mb-8 max-w-md font-light">Get access to exclusive offers, new arrivals, and other perks delivered to your inbox.</p>
              <form onSubmit={submitEmail} className="flex flex-col sm:flex-row max-w-lg w-full gap-3 sm:gap-0">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 border border-gray-300 p-4 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-shadow rounded-none"
                />
                <button type="submit" className="bg-black hover:bg-gray-800 text-white px-8 py-4 font-bold uppercase tracking-widest text-sm transition-colors rounded-none whitespace-nowrap">
                  Sign Up
                </button>
              </form>
              <button type="button" onClick={() => setModal('privacy')} className="self-start text-xs text-gray-500 mt-6 underline hover:text-gray-900 uppercase tracking-wider">
                Privacy policy
              </button>
            </div>

            <div className="flex flex-col justify-center items-start lg:pl-16">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-blue-50 rounded-full">
                  <CreditCard className="text-blue-800" size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900">Encore Credit Card</h3>
              </div>
              <p className="text-gray-600 text-base mb-8 max-w-md font-light">Extra 20% off your first purchase with your new card at Gap.</p>
              <div className="flex flex-wrap gap-4">
                <button type="button" onClick={() => setModal('credit')} className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-4 font-bold uppercase tracking-widest text-sm transition-all hover:shadow-lg">
                  Apply Now
                </button>
                <button type="button" onClick={() => setModal('credit')} className="bg-white border-2 border-gray-200 text-gray-900 px-8 py-4 font-bold uppercase tracking-widest text-sm hover:border-gray-900 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-b border-gray-200">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {[
              ['Customer Support', ['Customer service', 'Shipping', 'Returns & exchanges', 'Track your order', 'Gift cards', 'Size & fit guides', 'Buy online, pick up in store']],
              ['Encore Membership', ["Become an Encore Member - it's free", 'Learn more about Encore', 'Encore Credit Card', 'Apply now']],
              ['About Us', ['Careers', 'Our values', 'Create Better', 'Inclusion & Belonging', 'Join our creator community']],
            ].map(([title, links]) => (
              <div key={title as string}>
                <h4 className="font-bold text-gray-900 mb-8 uppercase tracking-widest text-xs">{title}</h4>
                <ul className="space-y-4 text-sm text-gray-600">
                  {(links as string[]).map((link) => (
                    <li key={link}>
                      <button type="button" onClick={() => footerAction(link)} className="hover:text-blue-800 transition-colors text-left">
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 lg:col-span-1 border-t lg:border-t-0 pt-8 lg:pt-0 border-gray-100">
              <h4 className="font-bold text-gray-900 mb-8 uppercase tracking-widest text-xs">Find Us</h4>
              <ul className="space-y-4 text-sm text-gray-600 mb-10 flex flex-wrap lg:block gap-x-8 gap-y-4">
                {['Contact us', 'Store locator', 'Sign up for texts'].map((link) => (
                  <li key={link} className={link === 'Contact us' ? 'w-full lg:w-auto' : ''}>
                    <button type="button" onClick={() => (link === 'Store locator' ? setModal('store') : footerAction(link))} className="hover:text-blue-800 transition-colors text-left">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setModal('app')}
                className="w-full p-6 bg-gray-50 border border-gray-100 flex items-center space-x-5 hover:bg-white hover:shadow-md transition-all group text-left"
              >
                <div className="bg-white p-3 rounded-full shadow-sm group-hover:shadow border border-gray-100 transition-all">
                  <Smartphone size={24} className="text-gray-700" strokeWidth={1.5} />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-gray-900 uppercase tracking-wider mb-1">Get the App</h5>
                  <p className="text-xs text-gray-500 font-medium">Scan QR to download</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex space-x-8 text-gray-400">
            {[
              ['Instagram', Instagram],
              ['Facebook', Facebook],
              ['Twitter', Twitter],
              ['YouTube', Youtube],
            ].map(([name, Icon]) => {
              const SocialIcon = Icon as typeof Instagram;
              return (
                <button key={name as string} type="button" onClick={() => openSocial(name as string)} className="hover:text-gray-900 transition-colors" aria-label={name as string}>
                  <SocialIcon size={22} strokeWidth={1.5} />
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-gray-500 font-medium">
            <span className="text-gray-400">© 2026 The Gap, Inc.</span>
            {['Privacy Policy', 'Your Privacy Choices', 'Terms of Use', 'Sustainability', 'About Gap Inc.'].map((link) => (
              <button key={link} type="button" onClick={() => footerAction(link)} className="hover:text-gray-900 transition-colors">
                {link}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {isSearchOpen && (
        <div className="fixed inset-0 z-[70] bg-black/50 px-4 py-8" role="dialog" aria-modal="true">
          <form onSubmit={submitSearch} className="mx-auto max-w-xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-serif font-bold">Search Gap</h2>
              <button type="button" onClick={() => setIsSearchOpen(false)} aria-label="Close search">
                <X size={22} />
              </button>
            </div>
            <div className="relative">
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search products"
                className="w-full border border-gray-300 px-4 py-4 pr-14 focus:border-blue-900 focus:outline-none"
                autoFocus
              />
              <button type="submit" className="absolute right-4 top-4 text-gray-500" aria-label="Run search">
                <Search size={20} />
              </button>
            </div>
          </form>
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-black/50 px-4 py-8" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg bg-white p-7 shadow-2xl">
            <div className="mb-5 flex items-start justify-between gap-6">
              <div className="flex items-center gap-3">
                {modal === 'store' && <MapPin className="text-blue-800" />}
                {modal === 'gifts' && <Gift className="text-blue-800" />}
                {modal === 'bag' && <ShoppingBag className="text-blue-800" />}
                {modal === 'account' && <User className="text-blue-800" />}
                {!['store', 'gifts', 'bag', 'account'].includes(modal) && <Package className="text-blue-800" />}
                <h2 className="text-2xl font-serif font-bold capitalize">{modal === 'bag' ? 'Shopping Bag' : modal}</h2>
              </div>
              <button type="button" onClick={() => setModal(null)} aria-label="Close modal">
                <X size={22} />
              </button>
            </div>

            <p className="mb-6 text-gray-600 leading-relaxed">
              {modal === 'bag'
                ? cartCount > 0
                  ? `Your bag has ${cartCount} item${cartCount === 1 ? '' : 's'}. Checkout actions are ready for connection.`
                  : 'Your bag is empty. Add a product from New arrivals.'
                : modalCopy[modal] || `${modal} product details are ready. Choose Quick Add to place this item in your bag.`}
            </p>

            {modal === 'store' && (
              <div className="mb-6 flex gap-3">
                <input className="min-w-0 flex-1 border border-gray-300 px-4 py-3 focus:border-blue-900 focus:outline-none" placeholder="ZIP code or city" />
                <button type="button" onClick={() => showToast('Store search submitted')} className="bg-blue-900 px-5 py-3 text-sm font-bold uppercase tracking-widest text-white">
                  Search
                </button>
              </div>
            )}

            {modal === 'account' && (
              <div className="mb-6 grid gap-3">
                <input className="border border-gray-300 px-4 py-3 focus:border-blue-900 focus:outline-none" placeholder="Email address" />
                <input className="border border-gray-300 px-4 py-3 focus:border-blue-900 focus:outline-none" placeholder="Password" type="password" />
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {modal !== 'bag' && (
                <button type="button" onClick={() => showToast(`${modal} action submitted`)} className="bg-gray-900 px-6 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-black">
                  Continue
                </button>
              )}
              <button type="button" onClick={() => setModal(null)} className="border-2 border-gray-200 px-6 py-3 text-sm font-bold uppercase tracking-widest text-gray-900 hover:border-gray-900">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
