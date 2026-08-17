import { Search, ShoppingBag, UserRound, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar({ cartCount, onCart, onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>NOIRÉ</a>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <a href="#top" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
        <a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a>
        <a href="#story" onClick={() => setMenuOpen(false)}>About</a>
      </nav>

      <div className="nav-actions">
        <button className="icon-btn" aria-label="Search" onClick={onSearch}><Search size={19} /></button>
        <button className="icon-btn desktop-only" aria-label="Account"><UserRound size={19} /></button>
        <button className="icon-btn cart-btn" aria-label="Cart" onClick={onCart}>
          <ShoppingBag size={19} />
          {cartCount > 0 && <span>{cartCount}</span>}
        </button>
        <button className="menu-btn" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;