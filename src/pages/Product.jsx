import { useParams } from "react-router-dom";

import { keyboards } from "../data/Keyboards";

function Product() {
  const { slug } = useParams();

  const product = keyboards.find((keyboard) => keyboard.slug === slug);

  if (!product) {
    return (
      <main className="product-page">
        <div className="container">
          <h1>Teclado não encontrado.</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="product-page">
      <div className="container">
        <img src={product.image} alt={product.name} />

        <div>
          <span className="product-category">{product.category}</span>

          <h1>{product.name}</h1>

          <p>
            Consulte o preço e a disponibilidade atualizados no Mercado Livre.
          </p>

          <p>{product.description}</p>

          <ul>
            <li>
              <strong>Switch:</strong> {product.switch || "Não informado"}
            </li>

            <li>
              <strong>Conexão:</strong> {product.connection || "Não informado"}
            </li>

            <li>
              <strong>Layout:</strong> {product.layout || "Não informado"}
            </li>
          </ul>

          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="buy-button"
          >
            Ver oferta no Mercado Livre
          </a>
        </div>
      </div>
    </main>
  );
}

export default Product;
