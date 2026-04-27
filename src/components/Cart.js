function Cart({ cart, onRemoveFromCart, onClearCart }) {
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price.replace('$', '')), 0);

  return (
    <div className="cart-page">
      <h2>Carrito de Compras</h2>
      {cart.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li key={`${item.name}-${index}`} className="cart-item">
                <div className="cart-item-info">
                  <strong>{item.name}</strong>
                  <p className="price">{item.price}</p>
                </div>
                <button type="button" onClick={() => onRemoveFromCart(index)}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <h3>Total: ${total.toFixed(2)}</h3>
            <div className="cart-actions">
              <button type="button" onClick={onClearCart} className="clear-cart-btn">
                Vaciar carrito
              </button>
              <button className="checkout-btn">Proceder al pago</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;

