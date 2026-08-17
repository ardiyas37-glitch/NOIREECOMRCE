import { Heart, Plus } from "lucide-react";

const money = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

function ProductCard({ product, liked, onLike, onAdd }) {
  return (
    <article className="product-card">
      <div className={`product-visual tone-${product.tone}`}>
        <div className="visual-ring" />
        <div className="visual-label">NOIRÉ</div>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button className={`wishlist ${liked ? "liked" : ""}`} onClick={() => onLike(product.id)} aria-label="Wishlist">
          <Heart size={17} fill={liked ? "currentColor" : "none"} />
        </button>
        <button className="quick-add" onClick={() => onAdd(product)} aria-label="Add to cart">
          <Plus size={18} />
        </button>
      </div>

      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <h3>{product.name}</h3>
        </div>
        <strong>{money(product.price)}</strong>
      </div>
    </article>
  );
}

export default ProductCard;