import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import ContactForm from './components/ContactForm';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: 'Collar de macramé',
      price: '$25',
      image: '/images/collar1.jpg',
      variants: [
        {
          id: '1a',
          name: 'Collar Macramé Tierra',
          price: '$25',
          image: '/images/collar1.jpg',
          description: 'Collar hecho a mano con cuentas de madera y tonos cálidos.',
        },
        {
          id: '1b',
          name: 'Collar Macramé Azul',
          price: '$27',
          image: '/images/collar2.jpg',
          description: 'Diseño en azul con detalles de hilo suave y elegante.',
        },
        {
          id: '1c',
          name: 'Collar Macramé Rosa',
          price: '$29',
          image: '/images/collar3.jpg',
          description: 'Modelo romántico con perlas y nudos delicados.',
        },
      ],
    },
    { id: 2, name: 'Taza pintada a mano', price: '$18', image: '/images/taza.jpg',
      variants: [
        {
          id: '2a',
          name: 'Taza Pintada Floral',
          price: '$18',
          image: '/images/taza.jpg',
          description: 'Taza decorada con motivos florales pintados a mano.',
        },
        {
          id: '2b',
          name: 'Taza Pintada Geométrica',
          price: '$20',
          image: '/images/taza2.jpg',
          description: 'Diseño geométrico moderno en colores vibrantes.',
        },
        {
          id: '2c',
          name: 'Taza Pintada Abstracta',
          price: '$22',
          image: '/images/taza3.jpg',
          description: 'Arte abstracto único, cada taza es una obra original.',
        },
      ],
    },
    { id: 3, name: 'Bolso de tela artesanal', price: '$32', image: '/images/bolso.jpg',
      variants: [
        {
          id: '3a',
          name: 'Bolso Tejido Clásico',
          price: '$32',
          image: '/images/bolso.jpg',
          description: 'Bolso de tela tejida a mano con diseño clásico y resistente.',
        },
        {
          id: '3b',
          name: 'Bolso Tejido Moderno',
          price: '$35',
          image: '/images/bolso1.jpg',
          description: 'Diseño moderno con patrones geométricos y colores vibrantes.',
        },
        {
          id: '3c',
          name: 'Bolso Tejido Elegante',
          price: '$38',
          image: '/images/bolso3.jpg',
          description: 'Modelo elegante con detalles finos y acabados premium.',
        },
      ],
    },
  ];

  const handleAddToCart = (product) => {
    setCart((currentCart) => [...currentCart, product]);
  };

  const handleRemoveFromCart = (indexToRemove) => {
    setCart((currentCart) => currentCart.filter((_, index) => index !== indexToRemove));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      <div className="App">
        <Header cartCount={cart.length} />
        <main>
          <section className="hero">
            <div className="hero-content">
              <h2>Bienvenidos a Artesanías Luna</h2>
              <p>Explora productos únicos hechos a mano, añade tus favoritos al carrito y finaliza tu pedido sin salir de la página.</p>
            </div>
          </section>
          <Routes>
            <Route
              path="/"
              element={<ProductList products={products} onAddToCart={handleAddToCart} />}
            />
            <Route
              path="/product/:id"
              element={<ProductDetail products={products} onAddToCart={handleAddToCart} />}
            />
            <Route path="/cart" element={<Cart cart={cart} onRemoveFromCart={handleRemoveFromCart} onClearCart={handleClearCart} />} />
            <Route path="/contact" element={<ContactForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;