import { Link } from 'react-router-dom';

function ProductList({ products, onAddToCart }) {
  return (
    <div className="product-list">
      <h2>Lista de Productos</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.image && <img src={product.image} alt={product.name} className="product-thumb" />}
            <strong>{product.name}</strong>
            <p className="price">{product.price}</p>
            <div className="product-actions">
              <button type="button" onClick={() => onAddToCart({ name: product.name, price: product.price, image: product.image })}>
                Agregar al carrito
              </button>
              <Link to={`/product/${product.id}`} className="product-link">
                Ver detalles
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;