import ProductCard from "./ProductCard.jsx";

function ProductGrid({ products, liked, onLike, onAdd }) {
  if (!products.length) {
    return <div className="empty-state">Produk tidak ditemukan.</div>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          liked={liked.includes(product.id)}
          onLike={onLike}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}

export default ProductGrid;