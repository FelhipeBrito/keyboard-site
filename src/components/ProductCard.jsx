function formatPrice(price) {
  if (price === null || price === undefined) {
    return "Ver preço";
  }

  return `R$ ${price.toFixed(2).replace(".", ",")}`;
}

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <h2>{product.name}</h2>

        <a href={`/teclados/${product.slug}`} className="details-button">
          Ver detalhes
        </a>
      </div>
    </article>
  );
}

export default ProductCard;
