import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Search, Star, Heart, ArrowLeft, Package, Truck, Shield, CreditCard, Plus, Minus, X, Percent, Flame, Gift, Eye, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const categories = ["All", "Electronics", "Audio", "Fashion", "Accessories", "Home"];

const products = [
  { id: 1, name: "MacBook Pro M3", price: 2499, oldPrice: 2799, rating: 4.9, reviews: 342, img: "💻", category: "Electronics", badge: "Best Seller", desc: "M3 Pro chip, 18GB RAM, 512GB SSD, 14-inch Liquid Retina XDR display" },
  { id: 2, name: "iPhone 15 Pro Max", price: 1199, oldPrice: 1399, rating: 4.8, reviews: 891, img: "📱", category: "Electronics", badge: "New", desc: "A17 Pro chip, 48MP camera, Titanium design, USB-C" },
  { id: 3, name: "Sony WH-1000XM5", price: 349, oldPrice: 399, rating: 4.7, reviews: 1205, img: "🎧", category: "Audio", badge: "", desc: "Industry-leading noise cancellation, 30hr battery" },
  { id: 4, name: "iPad Air M2", price: 599, oldPrice: 699, rating: 4.6, reviews: 567, img: "📟", category: "Electronics", badge: "Hot", desc: "M2 chip, 10.9-inch Liquid Retina, Apple Pencil support" },
  { id: 5, name: "Nike Air Max 90", price: 130, oldPrice: 160, rating: 4.5, reviews: 2340, img: "👟", category: "Fashion", badge: "", desc: "Classic design, Air cushioning, premium leather upper" },
  { id: 6, name: "Samsung 4K Monitor", price: 449, oldPrice: 549, rating: 4.4, reviews: 890, img: "🖥️", category: "Electronics", badge: "", desc: "32-inch UHD, HDR10, USB-C hub, 99% sRGB" },
  { id: 7, name: "Mechanical Keyboard", price: 159, oldPrice: 199, rating: 4.8, reviews: 432, img: "⌨️", category: "Accessories", badge: "Popular", desc: "Cherry MX switches, RGB backlight, aluminum frame" },
  { id: 8, name: "Gaming Mouse Pro", price: 79, oldPrice: 99, rating: 4.6, reviews: 1567, img: "🖱️", category: "Accessories", badge: "", desc: "25K DPI sensor, 70hr battery, ergonomic design" },
  { id: 9, name: "AirPods Pro 2", price: 249, oldPrice: 279, rating: 4.8, reviews: 3421, img: "🎵", category: "Audio", badge: "Best Seller", desc: "Active Noise Cancellation, Adaptive Audio, USB-C" },
  { id: 10, name: "Smart Watch Ultra", price: 799, oldPrice: 899, rating: 4.7, reviews: 654, img: "⌚", category: "Electronics", badge: "New", desc: "49mm titanium case, precision dual-frequency GPS" },
  { id: 11, name: "Desk Lamp LED", price: 45, oldPrice: 59, rating: 4.3, reviews: 234, img: "💡", category: "Home", badge: "", desc: "Touch dimming, 3 color modes, wireless charging base" },
  { id: 12, name: "Wireless Charger", price: 35, oldPrice: 49, rating: 4.5, reviews: 876, img: "🔋", category: "Accessories", badge: "", desc: "15W fast charge, Qi2 compatible, LED indicator" },
];

const EcommercePlatform = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<{id: number; qty: number}[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [addedId, setAddedId] = useState<number | null>(null);
  const { toast } = useToast();

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const addToCart = (id: number) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === id);
      if (existing) return prev.map(c => c.id === id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { id, qty: 1 }];
    });
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
    const p = products.find(pr => pr.id === id)!;
    toast({ title: "Added to Cart ✓", description: `${p.name} added successfully` });
  };

  const removeFromCart = (id: number) => setCart(prev => prev.filter(c => c.id !== id));

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(c => {
      if (c.id !== id) return c;
      const newQty = c.qty + delta;
      return newQty <= 0 ? c : { ...c, qty: newQty };
    }).filter(c => c.qty > 0));
  };

  const toggleFav = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
    const p = products.find(pr => pr.id === id)!;
    if (!favorites.includes(id)) {
      toast({ title: "Added to Wishlist ❤️", description: p.name });
    }
  };

  const cartTotal = cart.reduce((sum, c) => {
    const p = products.find(pr => pr.id === c.id);
    return sum + (p ? p.price * c.qty : 0);
  }, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/#projects"><Button variant="ghost" size="icon"><ArrowLeft size={20} /></Button></Link>
            <h1 className="text-xl font-black text-primary hidden sm:block">🛒 ShopFlow</h1>
          </div>
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Search products..." />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Heart size={20} />
              {favorites.length > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-[10px] text-white rounded-full flex items-center justify-center font-bold">{favorites.length}</span>}
            </Button>
            <Button variant="ghost" size="icon" className="relative" onClick={() => setShowCart(!showCart)}>
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <motion.span key={cartCount} initial={{ scale: 1.5 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-[10px] text-primary-foreground rounded-full flex items-center justify-center font-bold">{cartCount}</motion.span>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/40 z-50" onClick={() => setShowCart(false)} />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25 }} className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-card border-l border-border/50 z-50 flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-border/50">
                <h3 className="text-lg font-black text-foreground">Shopping Cart ({cartCount})</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowCart(false)}><X size={20} /></Button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingCart size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground font-medium">Your cart is empty</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">Add some products to get started</p>
                  </div>
                ) : cart.map(item => {
                  const p = products.find(pr => pr.id === item.id)!;
                  return (
                    <motion.div key={item.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border/30">
                      <span className="text-3xl">{p.img}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-foreground truncate">{p.name}</h4>
                        <p className="text-xs text-primary font-black">${(p.price * item.qty).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => updateQty(item.id, -1)} className="p-1 rounded-md bg-muted hover:bg-muted/80"><Minus size={12} /></button>
                        <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-1 rounded-md bg-muted hover:bg-muted/80"><Plus size={12} /></button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="p-1 text-destructive hover:bg-destructive/10 rounded-md"><X size={14} /></button>
                    </motion.div>
                  );
                })}
              </div>
              {cart.length > 0 && (
                <div className="p-4 border-t border-border/50 space-y-3">
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-black text-foreground">${cartTotal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Shipping</span><span className="font-bold text-green-500">Free</span></div>
                  <div className="flex justify-between text-lg font-black border-t border-border/30 pt-3"><span>Total</span><span className="text-primary">${cartTotal.toLocaleString()}</span></div>
                  <Button className="w-full rounded-xl h-12 font-bold text-base gap-2" onClick={() => toast({ title: "Order Placed! 🎉", description: "Your order has been confirmed" })}><Check size={16} /> Checkout</Button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50" onClick={() => setSelectedProduct(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 40 }} className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[600px] md:max-h-[80vh] bg-card rounded-3xl border border-border/50 z-50 overflow-y-auto shadow-2xl">
              <div className="relative">
                <div className="h-56 bg-muted/30 flex items-center justify-center">
                  <motion.span initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="text-8xl">{selectedProduct.img}</motion.span>
                  {selectedProduct.badge && <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-bold">{selectedProduct.badge}</span>}
                  {selectedProduct.oldPrice > selectedProduct.price && <span className="absolute top-4 right-4 px-3 py-1 rounded-lg bg-destructive text-white text-xs font-bold">-{Math.round((1 - selectedProduct.price / selectedProduct.oldPrice) * 100)}%</span>}
                </div>
                <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 p-2 rounded-full bg-background/80 backdrop-blur-sm"><X size={16} /></button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">{selectedProduct.category}</p>
                  <h2 className="text-2xl font-black text-foreground">{selectedProduct.name}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex">{[...Array(5)].map((_, s) => <Star key={s} size={14} className={s < Math.floor(selectedProduct.rating) ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground/30"} />)}</div>
                  <span className="text-sm font-bold text-foreground">{selectedProduct.rating}</span>
                  <span className="text-xs text-muted-foreground">({selectedProduct.reviews.toLocaleString()} reviews)</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{selectedProduct.desc}</p>
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-black text-primary">${selectedProduct.price.toLocaleString()}</span>
                  {selectedProduct.oldPrice > selectedProduct.price && <span className="text-lg text-muted-foreground line-through">${selectedProduct.oldPrice.toLocaleString()}</span>}
                </div>
                <div className="flex gap-3 pt-2">
                  <Button className="flex-1 rounded-xl h-12 font-bold gap-2" onClick={() => { addToCart(selectedProduct.id); setSelectedProduct(null); }}><ShoppingCart size={16} /> Add to Cart</Button>
                  <Button variant="outline" size="icon" className="h-12 w-12 rounded-xl" onClick={() => toggleFav(selectedProduct.id)}>
                    <Heart size={18} className={favorites.includes(selectedProduct.id) ? "text-destructive fill-destructive" : ""} />
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2">
                  {[{ icon: <Truck size={14} />, t: "Free Shipping" }, { icon: <Shield size={14} />, t: "2yr Warranty" }, { icon: <Package size={14} />, t: "Easy Returns" }].map(f => (
                    <div key={f.t} className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/30 text-[10px] font-bold text-muted-foreground"><span className="text-primary">{f.icon}</span>{f.t}</div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10 border-b border-border/30">
        <div className="container mx-auto px-4 py-2 flex items-center justify-center gap-4 text-xs font-bold text-foreground overflow-x-auto whitespace-nowrap">
          <span className="flex items-center gap-1"><Truck size={12} className="text-primary" /> Free Shipping $50+</span>
          <span className="text-border">|</span>
          <span className="flex items-center gap-1"><Percent size={12} className="text-primary" /> Up to 40% OFF</span>
          <span className="text-border hidden sm:inline">|</span>
          <span className="hidden sm:flex items-center gap-1"><Gift size={12} className="text-primary" /> Gift Cards Available</span>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="container mx-auto px-4 py-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-gradient-to-br from-primary/15 via-accent/8 to-secondary/15 p-8 md:p-14 border border-primary/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/10 rounded-full blur-[80px]" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-bold mb-4"><Flame size={12} /> Flash Sale - Limited Time</div>
            <h2 className="text-3xl md:text-5xl font-black text-foreground mb-3 leading-tight">New Arrivals<br />Just Landed</h2>
            <p className="text-muted-foreground mb-6 max-w-md">Discover the latest tech gadgets and fashion essentials with exclusive deals.</p>
            <div className="flex items-center gap-3">
              <Button className="rounded-xl px-8 gap-2"><ShoppingCart size={16} /> Shop Now</Button>
              <Button variant="outline" className="rounded-xl px-8">View Deals</Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: <Truck size={18} />, text: "Free Shipping", sub: "On orders $50+" },
            { icon: <Shield size={18} />, text: "Secure Payment", sub: "SSL encrypted" },
            { icon: <Package size={18} />, text: "Easy Returns", sub: "30-day policy" },
            { icon: <CreditCard size={18} />, text: "Installments", sub: "0% interest" },
          ].map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/30 hover:border-primary/20 transition-colors">
              <span className="p-2 rounded-lg bg-primary/10 text-primary">{f.icon}</span>
              <div><span className="text-xs font-bold text-foreground block">{f.text}</span><span className="text-[10px] text-muted-foreground">{f.sub}</span></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-black text-foreground">Trending Products</h3>
          <span className="text-xs text-muted-foreground">{filtered.length} products</span>
        </div>
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted"}`}>{cat}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.div key={product.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.03 }} whileHover={{ y: -6 }} className="group rounded-2xl bg-card border border-border/50 overflow-hidden cursor-pointer hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20 transition-all" onClick={() => setSelectedProduct(product)}>
                <div className="h-44 bg-muted/20 flex items-center justify-center relative">
                  <motion.span className="text-5xl group-hover:scale-110 transition-transform" whileHover={{ rotate: [0, -5, 5, 0] }}>{product.img}</motion.span>
                  <button onClick={(e) => { e.stopPropagation(); toggleFav(product.id); }} className="absolute top-2 right-2 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors">
                    <Heart size={14} className={favorites.includes(product.id) ? "text-destructive fill-destructive" : "text-muted-foreground"} />
                  </button>
                  {product.badge && <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-primary/90 text-primary-foreground text-[10px] font-bold">{product.badge}</span>}
                  {product.oldPrice > product.price && <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-destructive text-white text-[10px] font-bold">-{Math.round((1 - product.price / product.oldPrice) * 100)}%</span>}
                  {/* Quick view overlay */}
                  <div className="absolute inset-0 bg-background/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                    <span className="p-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5"><Eye size={14} /> Quick View</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-[10px] text-primary/60 font-bold mb-1 uppercase tracking-wider">{product.category}</p>
                  <h4 className="text-sm font-bold text-foreground mb-2 truncate">{product.name}</h4>
                  <div className="flex items-center gap-1 mb-3">
                    <div className="flex">{[...Array(5)].map((_, s) => <Star key={s} size={10} className={s < Math.floor(product.rating) ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground/30"} />)}</div>
                    <span className="text-[10px] text-foreground font-bold">{product.rating}</span>
                    <span className="text-[10px] text-muted-foreground">({product.reviews.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-base font-black text-primary">${product.price}</span>
                      {product.oldPrice > product.price && <span className="text-[10px] text-muted-foreground line-through ml-1.5">${product.oldPrice}</span>}
                    </div>
                    <Button size="sm" className={`h-8 text-[10px] rounded-lg px-3 gap-1 transition-all ${addedId === product.id ? "bg-green-500 hover:bg-green-500" : ""}`} onClick={(e) => { e.stopPropagation(); addToCart(product.id); }}>
                      {addedId === product.id ? <><Check size={10} /> Added</> : <><Plus size={10} /> Add</>}
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4 py-8">
        <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/10 p-8 text-center">
          <h3 className="text-xl font-black text-foreground mb-2">Stay Updated</h3>
          <p className="text-sm text-muted-foreground mb-4">Subscribe to get exclusive deals and new arrivals</p>
          <div className="flex max-w-md mx-auto gap-2">
            <input className="flex-1 px-4 py-2.5 rounded-xl bg-background border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="your@email.com" />
            <Button className="rounded-xl px-6">Subscribe</Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 text-center border-t border-border/30">
        <p className="text-muted-foreground text-sm">Demo project by <span className="text-primary font-bold">Karim Mohamed Ragab</span></p>
        <Link to="/#projects" className="text-primary text-sm font-bold hover:underline inline-flex items-center gap-1 mt-1"><ArrowLeft size={12} /> Back to Portfolio</Link>
      </div>
    </div>
  );
};

export default EcommercePlatform;