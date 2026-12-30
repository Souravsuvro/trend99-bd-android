import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

type Product = { id: string; name: string; category: string; price: number; description: string };

// Demonstration data only. Do not interpret these as live inventory or prices.
const products: Product[] = [
  { id: 'demo-1', name: 'Everyday Cotton Tee', category: 'Clothing', price: 690, description: 'Comfortable everyday essential.' },
  { id: 'demo-2', name: 'Reusable Shopping Tote', category: 'Accessories', price: 390, description: 'A simple carry-all for daily shopping.' },
  { id: 'demo-3', name: 'Classic Water Bottle', category: 'Lifestyle', price: 550, description: 'Lightweight reusable bottle.' },
];
const money = (value: number) => new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT' }).format(value);

function App() {
  const [query, setQuery] = React.useState('');
  const [cart, setCart] = React.useState<Record<string, number>>({});
  const [language, setLanguage] = React.useState<'en' | 'bn'>('en');
  const bn = language === 'bn';
  const visible = products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);
  const add = (id: string) => setCart(prev => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  const remove = (id: string) => setCart(prev => {
    const next = { ...prev };
    if ((next[id] ?? 0) <= 1) delete next[id];
    else next[id] -= 1;
    return next;
  });
  return (
    <div className="shell">
      <header className="header">
        <a className="brand" href="#home">Trend99 <span>BD</span></a>
        <nav aria-label="Main navigation"><a href="#catalog">{bn ? 'পণ্য' : 'Shop'}</a><a href="#cart">{bn ? 'কার্ট' : 'Cart'} ({count})</a></nav>
        <button className="language" type="button" onClick={() => setLanguage(bn ? 'en' : 'bn')} aria-label="Switch language">{bn ? 'English' : 'বাংলা'}</button>
      </header>
      <main id="home">
        <section className="hero"><p className="eyebrow">TREND99 BD · DEMO</p><h1>{bn ? 'আপনার দৈনন্দিন কেনাকাটা, সহজভাবে।' : 'Everyday finds, made simple.'}</h1><p>{bn ? 'এটি একটি নমুনা স্টোর। এখনো অর্ডার নেওয়া হচ্ছে না।' : 'Explore our storefront preview. Ordering is not yet available.'}</p><a className="cta" href="#catalog">{bn ? 'পণ্য দেখুন' : 'Explore products'}</a></section>
        <section id="catalog" className="section" aria-labelledby="catalog-title"><div className="section-head"><h2 id="catalog-title">{bn ? 'পণ্যের তালিকা' : 'Featured products'}</h2><label>{bn ? 'পণ্য খুঁজুন' : 'Search products'}<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or category" /></label></div>
          <div className="grid">{visible.map(product => <article className="card" key={product.id}><div className="product-art" aria-hidden="true">✦</div><div className="card-body"><p className="category">{product.category}</p><h3>{product.name}</h3><p>{product.description}</p><div className="card-bottom"><strong>{money(product.price)}</strong><button type="button" onClick={() => add(product.id)}>{bn ? 'কার্টে যোগ করুন' : 'Add to cart'}</button></div></div></article>)}</div>
          {visible.length === 0 && <p role="status">{bn ? 'কোনো পণ্য পাওয়া যায়নি।' : 'No matching products.'}</p>}
        </section>
        <section id="cart" className="section cart" aria-labelledby="cart-title"><h2 id="cart-title">{bn ? 'আপনার কার্ট' : 'Your cart'} ({count})</h2>{count === 0 ? <p>{bn ? 'কার্ট খালি।' : 'Your cart is empty.'}</p> : <ul>{products.filter(p => cart[p.id]).map(p => <li key={p.id}><span>{p.name} × {cart[p.id]}</span><span>{money(p.price * cart[p.id])} <button type="button" onClick={() => remove(p.id)} aria-label={`Remove one ${p.name}`}>−</button><button type="button" onClick={() => add(p.id)} aria-label={`Add one ${p.name}`}>+</button></span></li>)}</ul>}<p className="total">{bn ? 'মোট' : 'Subtotal'}: {money(total)}</p><p className="notice" role="status">{bn ? 'চেকআউট এখনো চালু হয়নি। কোনো অর্ডার পাঠানো হবে না।' : 'Checkout is disabled in this preview. No orders are submitted.'}</p></section>
      </main>
      <footer>© Trend99 BD · Storefront prototype · No live transactions</footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
