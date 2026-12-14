
import './App.css'

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>ShopEase</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#cart">Cart 🛒</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <h1>Welcome to ShopEase!</h1>
        <p>Your one-stop destination for online shopping.</p>
        <button>Shop Now</button>
      </section>

      <section id="products" className="products">
        <h2>Our Products</h2>
        <p>Explore our latest collections.</p>

        <div className="product-grid">

          <div className="product-card">
            <div className="product-image">👕</div>
            <h3>Fashion T-Shirt</h3>
            <p>₹499</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">🎧</div>
            <h3>Wireless Headphones</h3>
            <p>₹999</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">⌚</div>
            <h3>Smart Watch</h3>
            <p>₹1,499</p>
            <button>Add to Cart</button>
          </div>

        </div>
      </section>
    </>
  )
}

export default App


