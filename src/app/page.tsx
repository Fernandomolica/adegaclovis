"use client"

import React, { useState, useEffect, useMemo } from 'react';
import { 
  GlassWater, 
  Beer, 
  Wine, 
  ShoppingBag, 
  Plus, 
  Minus, 
  X, 
  Zap, 
  IceCream, 
  Menu,
  ChevronRight,
  Flame,
  Star, 
  Search,
  Frown
} from 'lucide-react';

const AdegaDoClovis = () => {
  const [activeCategory, setActiveCategory] = useState('Combos');
  const [cart, setCart] = useState<any>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Dados dos produtos atualizados com suas correções de imagem e detalhes
  const products = [
    // COMBOS
    { 
      id: 1, 
      name: "Combo Red Label + 4 Red Bull", 
      price: 189.90, 
      category: "Combos", 
      desc: "Acompanha 2 águas de coco retangulares e copo 700ml.",
      img: "https://http2.mlstatic.com/D_NQ_NP_954001-MLB53363016699_012023-O.webp?auto=format&fit=crop&q=80&w=400",
      featured: true 
    },
    { 
      id: 2, 
      name: "Combo Gin Tanqueray + 4 Tônicas", 
      price: 210.00, 
      category: "Combos", 
      desc: "Acompanha especiarias e gelo de coco.",
      img: "https://novagrill.com.br/wp-content/uploads/2024/12/700.webp?auto=format&fit=crop&q=80&w=400",
      featured: true
    },
    { 
      id: 15, 
      name: "Copo do Chefe (700ml)", 
      price: 35.00, 
      category: "Combos", 
      desc: "Whisky, Energético e Gelo de Água de Coco Retangular.",
      img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiNkZJWn11ymIRUSuUkzecUVU-JIudYLzHQwHLjUS8N1-3bFsm2ljpKhZmppU0bvjhigKsgGM66-wni5EQLwlMIVyPc9R5uIaVRsWPGfdCHGpm_flsbUWCUl_JV8j-m4JEUZxFVFAQVIOXITFGtWcXLjqmgxB9uYbq0hz9g47ka1IavNLZTlebXmEH9Xts/s630/cop%C3%A3o%20png%20-%20cop%C3%A3o%20fundo%20transparente%20-%20copao%20png%20sem%20fundo%20-%20copao%20-%20copao%20png%20whisky%20-%20copao%20de%20whisky%20png%20-%20copao%20de%20whisky%20fundo%20transparente%20-%20cop%C3%A3o%20gelo%20de%20coco%20e%20whisky%20-%20cop%C3%A3o%202025%20%20%20(9).png?auto=format&fit=crop&q=80&w=400",
      featured: true
    },

    // COCKTAILS
    { 
      id: 3, 
      name: "Negroni Classic", 
      price: 32.00, 
      category: "Cocktails", 
      desc: "Gin, Vermute Tinto e Campari.",
      img: "https://plus.unsplash.com/premium_photo-1661403953033-25f180296ad6?auto=format&fit=crop&q=80&w=400" 
    },
    { 
      id: 4, 
      name: "Margarita", 
      price: 28.00, 
      category: "Cocktails", 
      desc: "Tequila, Cointreau e suco de limão fresco.",
      img: "https://images.unsplash.com/photo-1632739186171-b2a442047bcd?auto=format&fit=crop&q=80&w=400" 
    },
    { 
      id: 5, 
      name: "Bloody Mary", 
      price: 30.00, 
      category: "Cocktails", 
      desc: "Vodka, suco de tomate e temperos da casa.",
      img: "https://images.unsplash.com/photo-1541546339599-ecdbfcf77378?auto=format&fit=crop&q=80&w=400" 
    },
    { 
      id: 6, 
      name: "Dry Martini", 
      price: 35.00, 
      category: "Cocktails", 
      desc: "Gin premium e Vermute Dry com azeitona.",
      img: "https://plus.unsplash.com/premium_photo-1664698362324-8d17123e09b4?auto=format&fit=crop&q=80&w=400" 
    },

    // WHISKY & DESTILADOS
    { id: 7, name: "Johnnie Walker Black Label", price: 165.00, category: "Whisky", desc: "1 Litro", img: "https://images.unsplash.com/photo-1617943653981-a3179570f67c?auto=format&fit=crop&q=80&w=400" },
    { id: 8, name: "Jack Daniel's Old No. 7", price: 149.00, category: "Whisky", desc: "1 Litro", img: "https://images.unsplash.com/photo-1692713463309-fc6b9a43a226?auto=format&fit=crop&q=80&w=400" },
    { id: 9, name: "Vodka Absolut", price: 95.00, category: "Destilados", desc: "1 Litro Clássica", img: "https://images.unsplash.com/photo-1677159943320-79fa10480efc?auto=format&fit=crop&q=80&w=400" },

    // CERVEJAS & OUTROS
    { id: 10, name: "Heineken Long Neck", price: 12.00, category: "Cervejas", desc: "330ml Gelada", img: "https://images.unsplash.com/photo-1588182030446-c3fae46fb125?auto=format&fit=crop&q=80&w=400" },
    { id: 11, name: "Corona Extra", price: 11.00, category: "Cervejas", desc: "330ml com limão opcional", img: "https://images.unsplash.com/photo-1621428674699-90ec7bae03c9?auto=format&fit=crop&q=80&w=400" },
    { id: 12, name: "Red Bull Energy Drink", price: 14.00, category: "Energéticos", desc: "Lata 250ml", img: "https://images.unsplash.com/photo-1721149831436-9338416a0a29?auto=format&fit=crop&q=80&w=400" },
    { id: 13, name: "Água de Coco Quadrada", price: 8.00, category: "Acompanhamentos", desc: "Gelo especial saborizado", img: "https://i3-imagens-prd.araujo.com.br/webp/KIT_17292_6/KIT_17292_6_1.webp?auto=format&fit=crop&q=80&w=400" },
  ];

  const categories = ["Combos", "Cocktails", "Whisky", "Destilados", "Cervejas", "Energéticos"];

  // Lógica de Busca e Filtro Melhorada
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.desc.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = activeCategory === 'Todos' || p.category === activeCategory;
      
      // Se estiver buscando, ignora a categoria ativa para mostrar todos os resultados possíveis
      if (searchTerm.length > 0) return matchesSearch;
      
      return matchesCategory;
    });
  }, [activeCategory, searchTerm]);

  const addToCart = (product:any) => {
    const existing = cart.find((item:any) => item.id === product.id);
    if (existing) {
      setCart(cart.map((item:any) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id:any) => {
    setCart(cart.filter((item:any) => item.id !== id));
  };

  const updateQty = (id:any, delta:any) => {
    setCart(cart.map((item:any) => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((acc:any, item:any) => acc + (item.price * item.qty), 0);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-500/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-stone-950/80 backdrop-blur-md border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-600/20">
              <GlassWater className="text-white" />
            </div>
            <div className="cursor-pointer" onClick={() => {setActiveCategory('Combos'); setSearchTerm('');}}>
              <h1 className="text-xl font-bold tracking-tight uppercase italic text-amber-500">Adega do Clóvis</h1>
              <p className="text-[10px] text-stone-500 font-medium tracking-widest uppercase">Premium Delivery</p>
            </div>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 w-4 h-4" />
              <input 
                type="text" 
                placeholder="O que vamos beber hoje?"
                className="w-full bg-stone-900 border border-stone-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 hover:bg-stone-900 rounded-full transition-colors"
          >
            <ShoppingBag className="w-6 h-6" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-600 text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-stone-950">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero Section - Esconde quando está buscando para focar nos resultados */}
      {!searchTerm && (
        <section className="relative h-[60vh] overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1597290282695-edc43d0e7129?auto=format&fit=crop&q=80&w=1600" 
              className="w-full h-full object-cover opacity-40"
              alt="Adega Interior"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-transparent"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-600/10 border border-amber-600/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-6">
              <Flame className="w-3 h-3 fill-current" /> Aberto até as 04:00
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
              A NOITE SÓ <br />
              <span className="text-amber-500">COMEÇA AQUI.</span>
            </h2>
            <p className="text-stone-400 max-w-lg mb-8 text-lg">
              Os melhores rótulos, combos explosivos e cocktails clássicos entregues gelados em minutos. O Clóvis garante a diversão.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => {setActiveCategory('Todos'); window.scrollTo({top: 600, behavior: 'smooth'});}}
                className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg shadow-amber-600/20 active:scale-95"
              >
                Pedir agora
              </button>
              <button 
                onClick={() => {setActiveCategory('Combos'); window.scrollTo({top: 600, behavior: 'smooth'});}}
                className="bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-3 rounded-full font-bold transition-all active:scale-95"
              >
                Ver Combos
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Categories Bar */}
      <nav className="sticky top-20 z-30 bg-stone-950 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar flex items-center gap-4 py-4">
          <button 
            onClick={() => {setActiveCategory('Todos'); setSearchTerm('');}}
            className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all ${
              activeCategory === 'Todos' && !searchTerm ? 'bg-amber-600 text-white' : 'bg-stone-900 text-stone-500 hover:text-stone-200'
            }`}
          >
            Todos
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => {setActiveCategory(cat); setSearchTerm('');}}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat && !searchTerm ? 'bg-amber-600 text-white' : 'bg-stone-900 text-stone-500 hover:text-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </nav>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            {searchTerm ? `Resultados para "${searchTerm}"` : activeCategory} 
            <span className="text-stone-600 text-sm font-medium">({filteredProducts.length})</span>
          </h3>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div 
                key={product.id} 
                className="group bg-stone-900/50 border border-stone-800 rounded-3xl overflow-hidden hover:border-amber-500/50 transition-all duration-500 flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {product.featured && (
                    <div className="absolute top-4 left-4 bg-amber-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-xl">
                      Mais Pedido
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-2">
                    <h4 className="font-bold text-lg leading-tight group-hover:text-amber-400 transition-colors">{product.name}</h4>
                    <p className="text-stone-500 text-xs mt-1">{product.desc}</p>
                  </div>
                  
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div>
                      <span className="text-stone-500 text-[10px] uppercase font-bold block">Preço</span>
                      <span className="text-xl font-black text-white italic">
                        R$ {product.price.toFixed(2)}
                      </span>
                    </div>
                    
                    <button 
                      onClick={() => addToCart(product)}
                      className="w-12 h-12 bg-amber-600 hover:bg-amber-500 rounded-2xl flex items-center justify-center text-white transition-all transform hover:rotate-12 active:scale-90 shadow-lg shadow-amber-600/10"
                    >
                      <Plus className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center">
            <Frown className="w-16 h-16 text-stone-800 mb-4" />
            <h4 className="text-xl font-bold text-stone-500">Nenhum produto encontrado</h4>
            <p className="text-stone-700 mt-2">Tente buscar por outro nome ou categoria.</p>
            <button 
              onClick={() => {setSearchTerm(''); setActiveCategory('Todos');}}
              className="mt-6 text-amber-500 font-bold hover:underline"
            >
              Ver todos os produtos
            </button>
          </div>
        )}
      </main>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-stone-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-stone-800 flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" /> Seu Carrinho
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-stone-800 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-stone-800 rounded-full flex items-center justify-center mb-4">
                    <GlassWater className="w-10 h-10 text-stone-600" />
                  </div>
                  <p className="text-stone-500 font-medium italic">A adega está cheia, seu carrinho nem tanto...</p>
                </div>
              ) : (
                cart.map((item:any) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <img src={item.img} className="w-16 h-16 rounded-2xl object-cover border border-stone-800" />
                    <div className="flex-1">
                      <h4 className="font-bold text-sm">{item.name}</h4>
                      <p className="text-amber-500 text-xs font-bold">R$ {item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-3 bg-stone-950 p-1 rounded-xl border border-stone-800">
                      <button onClick={() => updateQty(item.id, -1)} className="p-1 text-stone-400 hover:text-white"><Minus className="w-3 h-3" /></button>
                      <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="p-1 text-stone-400 hover:text-white"><Plus className="w-3 h-3" /></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-stone-600 hover:text-red-500 p-1 transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-stone-950 border-t border-stone-800 space-y-4">
                <div className="flex justify-between items-center text-stone-400 text-sm">
                  <span>Subtotal</span>
                  <span>R$ {cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-white text-lg font-black italic">
                  <span>TOTAL</span>
                  <span className="text-amber-500">R$ {cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full bg-amber-600 hover:bg-amber-500 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-amber-600/20 uppercase tracking-widest text-sm italic">
                  Finalizar Pedido via WhatsApp
                </button>
                <p className="text-[10px] text-center text-stone-500 uppercase font-bold tracking-widest">
                  Entrega estimada: 15-40 min
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-stone-950 border-t border-stone-800 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center">
                <GlassWater className="text-white w-4 h-4" />
              </div>
              <h1 className="text-lg font-bold tracking-tight uppercase italic text-amber-500">Adega do Clóvis</h1>
            </div>
            <p className="text-stone-500 text-sm leading-relaxed">
              O ponto de encontro virtual da galera que não deixa o copo esvaziar. Qualidade, gelo de coco e entrega relâmpago no Jaraguá.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Funcionamento</h4>
            <ul className="text-stone-500 text-sm space-y-2">
              <li className="flex justify-between border-b border-stone-900 pb-2"><span>Seg - Qui</span> <span>18:00 - 02:00</span></li>
              <li className="flex justify-between border-b border-stone-900 pb-2"><span>Sex - Sáb</span> <span className="text-amber-500 font-bold">18:00 - 06:00</span></li>
              <li className="flex justify-between border-b border-stone-900 pb-2"><span>Domingo</span> <span>16:00 - 00:00</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Contato</h4>
            <p className="text-stone-500 text-sm mb-4">Rua Francisco Barsanti - City Jaraguá-SP</p>
            <p className="text-amber-500 font-bold text-lg mb-6">(11) 94799-7473</p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer group">
                <span className="font-bold text-xs group-hover:text-white">IG</span>
              </div>
              <div className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer group">
                <span className="font-bold text-xs group-hover:text-white">FB</span>
              </div>
              <div className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer group">
                <span className="font-bold text-xs group-hover:text-white">WA</span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-12 border-t border-stone-900 text-center text-[10px] text-stone-700 font-bold uppercase tracking-[0.3em]">
          &copy; 2026 Adega do Clóvis - Beba com moderação
        </div>
      </footer>
    </div>
  );
};

export default AdegaDoClovis;