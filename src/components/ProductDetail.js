import { useParams, Link } from 'react-router-dom';

function ProductDetail({ products, onAddToCart }) {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div>
        <h2>Detalle del Producto</h2>
        <p>Producto no encontrado.</p>
        <Link to="/">Volver a productos</Link>
      </div>
    );
  }

  if (product.variants && product.variants.length > 0) {
    return (
      <div className="product-detail">
        <h2>{product.name}</h2>
        <p>Elige tu collar de macramé favorito entre nuestros modelos disponibles.</p>
        <div className="variant-grid">
          {product.variants.map((variant) => (
            <div key={variant.id} className="variant-card">
              <img src={variant.image} alt={variant.name} className="variant-image" />
              <strong>{variant.name}</strong>
              <p>{variant.description}</p>
              <p className="price">{variant.price}</p>
              <button type="button" onClick={() => onAddToCart({ name: variant.name, price: variant.price, image: variant.image })}>
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
        <div className="detail-footer">
          <Link to="/">Volver a productos</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <h2>{product.name}</h2>
      {product.image && <img src={product.image} alt={product.name} className="detail-image" />}
      <p>Precio: {product.price}</p>
      <p>Descripción: Artesanía original hecha a mano para tu hogar y estilo.</p>
      <button type="button" onClick={() => onAddToCart({ name: product.name, price: product.price, image: product.image })}>
        Agregar al carrito
      </button>
      <div className="detail-footer">
        <Link to="/">Volver a productos</Link>
      </div>
    </div>
  );
}

export default ProductDetail;
