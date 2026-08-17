import { Search, ShoppingBag, X, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Footer from "./components/Footer.jsx";
import products from "./data/products.js";

const money = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

function App() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [liked, setLiked] = useState([]);
  const [toast, setToast] = useState("");

  const categories = ["All", "Outerwear", "Shirts", "Pants", "Footwear"];

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [category, sort, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 1800);
  };

  const addToCart = (product) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) return current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...current, { ...product, qty: 1 }];
    });
    notify(`${product.name} ditambahkan ke cart`);
  };

  const updateQty = (id, delta) => {
    setCart((current) =>
      current.map((item) => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item)
    );
  };

  const removeItem = (id) => setCart((current) => current.filter((item) => item.id !== id));

  const toggleLike = (id) => {
    setLiked((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  };

  const scrollToShop = () => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="app">
      <Navbar
        cartCount={cartCount}
        onCart={() => setCartOpen(true)}
        onSearch={() => { setSearchOpen(true); setTimeout(() => document.getElementById("search-input")?.focus(), 50); }}
      />

      {searchOpen && (
        <div className="search-overlay">
          <div className="search-box">
            <Search size={21} />
            <input id="search-input" value={search} onChange={(e) => { setSearch(e.target.value); scrollToShop(); }} placeholder="Search products..." />
            <button onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={21} /></button>
          </div>
        </div>
      )}

      <Hero onShop={scrollToShop} />

      <section className="editorial" id="collection">
        <div className="editorial-copy">
          <p className="eyebrow">CURATED COLLECTION</p>
          <h2>Selected<br /><em>Essentials.</em></h2>
          <p>Quiet design, considered details, and pieces that work beyond a single season.</p>
          <button className="text-link plain" onClick={scrollToShop}>Explore collection <ArrowRight size={16} /></button>
        </div>
        <div className="editorial-art"><span>01</span><div className="art-circle" /><div className="art-shape" /><b>NOIRÉ</b></div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-top">
          <div>
            <p className="eyebrow">SHOP NOIRÉ</p>
            <h2>Essentials for <em>every day.</em></h2>
          </div>
          <span className="product-count">{filteredProducts.length} PRODUCTS</span>
        </div>

        <div className="shop-controls">
          <div className="category-tabs">
            {categories.map((item) => (
              <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="name">Name</option>
            <option value="low">Price: Low</option>
            <option value="high">Price: High</option>
          </select>
        </div>

        <ProductGrid products={filteredProducts} liked={liked} onLike={toggleLike} onAdd={addToCart} />
      </section>

      <section className="story" id="story">
        <div className="story-art"><span>NOIRÉ / 2026</span></div>
        <div className="story-copy">
          <p className="eyebrow">THE NOIRÉ PHILOSOPHY</p>
          <h2>Less noise.<br /><em>More intention.</em></h2>
          <p>NOIRÉ is built around the idea that modern essentials should feel effortless. We focus on form, function, material, and the small details that make everyday pieces feel considered.</p>
          <a className="text-link" href="#top">Read our story ↗</a>
        </div>
      </section>

      <section className="newsletter">
        <p className="eyebrow">STAY IN THE NOIRÉ WORLD</p>
        <h2>Quietly <em>informed.</em></h2>
        <p>New releases, selected stories, and occasional notes.</p>
        <form onSubmit={(e) => { e.preventDefault(); notify("Terima kasih sudah subscribe."); e.currentTarget.reset(); }}>
          <input type="email" required placeholder="Your email address" />
          <button className="btn btn-light">Subscribe</button>
        </form>
      </section>

      <Footer />

      {cartOpen && (
        <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head"><div><p className="eyebrow">YOUR BAG</p><h2>Cart ({cartCount})</h2></div><button onClick={() => setCartOpen(false)}><X size={21} /></button></div>

            {cart.length === 0 ? (
              <div className="cart-empty"><ShoppingBag size={30} /><p>Your bag is empty.</p><button className="btn btn-light" onClick={() => { setCartOpen(false); scrollToShop(); }}>Start Shopping</button></div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className={`mini-visual tone-${item.tone}`}>NOIRÉ</div>
                      <div className="cart-item-info"><h3>{item.name}</h3><p>{money(item.price)}</p>
                        <div className="qty"><button onClick={() => updateQty(item.id, -1)}><Minus size={13} /></button><span>{item.qty}</span><button onClick={() => updateQty(item.id, 1)}><Plus size={13} /></button><button className="remove" onClick={() => removeItem(item.id)}><Trash2 size={14} /></button></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Shipping calculated at checkout.</p><button className="btn btn-light full" onClick={() => notify("Checkout siap dihubungkan ke payment provider.")}>Checkout <ArrowRight size={16} /></button></div>
              </>
            )}
          </aside>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;