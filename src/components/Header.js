import { NavLink, Link } from 'react-router-dom';

function Header({ cartCount }) {
  return (
    <header className="App-header">
      <div className="brand">
        <div className="brand-text">
          <h1>Artesanías Luna</h1>
          <p>Tu tienda online de productos hechos a mano.</p>
        </div>
        <Link to="/cart" className="header-cart">
          <span className="cart-icon" role="img" aria-label="carrito">🛒</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
      <nav>
        <NavLink to="/" end>
          Productos
        </NavLink>
        <NavLink to="/contact">Contacto</NavLink>
      </nav>
    </header>
  );
}

export default Header;