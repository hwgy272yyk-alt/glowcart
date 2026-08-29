import { FiMenu, FiUser, FiShoppingCart, FiSearch } from "react-icons/fi";
import "./App.css";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import ProductList from "./pages/ProductList";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Signup from "./pages/Signup.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import Login from "./pages/Login";
import AdminOrders from "./pages/AdminOrders.jsx";
import banner1 from "./assets/banner1.jpeg";
import banner2 from "./assets/banner2.jpeg";
import banner3 from "./assets/banner3.jpeg";
import banner4 from "./assets/banner4.jpeg";

import bannerSheglam from "./assets/banner_sheglam.jpeg";
import bannerCetaphil from "./assets/banner_cetaphil.jpeg";
import bannerBioderma from "./assets/banner_bioderma.jpeg";
import bannerSkin1004 from "./assets/banner_skin1004.jpeg";

import product1 from "./assets/ceta3.jpeg";
import product2 from "./assets/bio6.jpeg";
import product3 from "./assets/cleanser1.jpeg";
import product4 from "./assets/shampoo5.jpeg";
import product5 from "./assets/sheglam1.jpeg";
import product6 from "./assets/lips1.jpeg";
import product7 from "./assets/eyes2.jpeg";
import product8 from "./assets/moisturizer2.jpeg";

import deal1 from "./assets/sheglam2.jpeg";
import deal2 from "./assets/ceta2.jpeg";
import deal3 from "./assets/bio2.jpeg";
import deal4 from "./assets/lips2.jpeg";
import deal5 from "./assets/shampoo2.jpeg";
import deal6 from "./assets/skin2.jpeg";

import hairfallBanner from "./assets/banner_hairfall.webp";
import dandruffBanner from "./assets/banner_dandruff.jpg";
import acneBanner from "./assets/banner_acne.jpeg";
import suntanBanner from "./assets/Banner_suntan.jpeg";

function HomePage({ cart, setCart })  {
  const navigate = useNavigate();
const [menuOpen, setMenuOpen] = useState(false);
  
  const [message, setMessage] = useState("");
const [searchText, setSearchText] = useState("");


const addToCart = (product) => {
  setCart((prevCart) => [...prevCart, product]);

  setMessage(`${product.name} added to cart`);

  setTimeout(() => {
    setMessage("");
  }, 2000);
};
const handleSearch = () => {
  const search = searchText.toLowerCase().trim();

  if (!search) {
    return;
  }

  if (
    search.includes("makeup") ||
    search.includes("lip") ||
    search.includes("eye") ||
    search.includes("face")
  ) {
    navigate("/products/category/makeup");
  } else if (search.includes("acne")) {
    navigate("/products/concern/acne");
  } else if (
    search.includes("hair fall") ||
    search.includes("hairfall")
  ) {
    navigate("/products/concern/hairfall");
  } else if (search.includes("dandruff")) {
    navigate("/products/concern/dandruff");
  } else if (
    search.includes("sun tan") ||
    search.includes("suntan") ||
    search.includes("tan")
  ) {
    navigate("/products/concern/suntan");
  } else if (search.includes("cetaphil")) {
    navigate("/products/brand/cetaphil");
  } else if (search.includes("bioderma")) {
    navigate("/products/brand/bioderma");
  } else if (search.includes("sheglam")) {
    navigate("/products/brand/sheglam");
  } else if (
    search.includes("skin1004") ||
    search.includes("skin 1004")
  ) {
    navigate("/products/brand/skin1004");
  } else {
    alert("No matching products found.");
  }
};

  

  return (
    <div className="app">
      <header className="topbar">
        <button
  className="icon-btn"
  onClick={() => setMenuOpen(true)}
>
  <FiMenu />
</button>

        <h1 className="logo-text">GlowKart</h1>

        <div className="top-icons">
          <button
            className="icon-btn"
            onClick={() => navigate("/login")}
          >
            <FiUser />
          </button>

          <button
            className="icon-btn"
            onClick={() => navigate("/cart")}
          >
            <FiShoppingCart />
            <span className="cart-count">{cart.length}</span>
          </button>
        </div>
      </header>
      {menuOpen && (
  <>
    <div
      className="menu-overlay"
      onClick={() => setMenuOpen(false)}
    ></div>

    <div className="category-menu">
      <div className="category-menu-header">
        <h2>Shop Categories</h2>

        <button onClick={() => setMenuOpen(false)}>
          ✕
        </button>
      </div>

      <button
        onClick={() => {
          navigate("/products/category/makeup");
          setMenuOpen(false);
        }}
      >
        💄 Makeup
      </button>

      <button
        onClick={() => {
          navigate("/products/concern/acne");
          setMenuOpen(false);
        }}
      >
        ✨ Acne Care
      </button>

      <button
        onClick={() => {
          navigate("/products/concern/suntan");
          setMenuOpen(false);
        }}
      >
        ☀️ Sun Tan Care
      </button>

      <button
        onClick={() => {
          navigate("/products/concern/hairfall");
          setMenuOpen(false);
        }}
      >
        💇 Hair Fall Care
      </button>

      <button
        onClick={() => {
          navigate("/products/concern/dandruff");
          setMenuOpen(false);
        }}
      >
        🧴 Dandruff Care
      </button>

      <button
        onClick={() => {
          navigate("/products/brand/cetaphil");
          setMenuOpen(false);
        }}
      >
        Cetaphil
      </button>

      <button
        onClick={() => {
          navigate("/products/brand/bioderma");
          setMenuOpen(false);
        }}
      >
        Bioderma
      </button>

      <button
        onClick={() => {
          navigate("/products/brand/sheglam");
          setMenuOpen(false);
        }}
      >
        SHEGLAM
      </button>

      <button
        onClick={() => {
          navigate("/products/brand/skin1004");
          setMenuOpen(false);
        }}
      >
        SKIN1004
      </button>
    </div>
  </>
)}

      {message && (
        <div className="cart-message">
          ✅ {message}
        </div>
      )}

     <div className="search-wrapper">
  <FiSearch className="search-icon" />

  <input
    type="text"
    placeholder="Search skincare, makeup, haircare..."
    value={searchText}
    onChange={(event) => setSearchText(event.target.value)}
    onKeyDown={(event) => {
      if (event.key === "Enter") {
        handleSearch();
      }
    }}
  />

  <button
    className="search-btn"
    onClick={handleSearch}
  >
    Search
  </button>
</div>

      <section className="banner-section">
        <div className="banner-scroll">
          <img
            src={banner1}
            alt="GlowKart Banner 1"
            className="home-banner"
          />

          <img
            src={banner2}
            alt="GlowKart Banner 2"
            className="home-banner"
          />

          <img
            src={banner3}
            alt="GlowKart Banner 3"
            className="home-banner"
          />

          <img
            src={banner4}
            alt="GlowKart Banner 4"
            className="home-banner"
          />
        </div>
      </section>

      <section className="glam-section">
        <div className="section-heading">
          <h2>✨ Glam Picks for You</h2>
          <p>Discover makeup favorites for face, eyes & lips</p>
        </div>

        <div className="glam-scroll">
          <div className="glam-card">
            <img src={product5} alt="SHEGLAM Makeup" />

            <span className="glam-tag">Trending</span>

            <h3>SHEGLAM Beauty Pick</h3>
            <p>Everyday Makeup Essential</p>

            <div className="glam-rating">
              ⭐ 4.8 <span>(145 reviews)</span>
            </div>

            <div className="glam-price">
              ৳ 1,490
            </div>

            <button
              onClick={() =>
                addToCart({
                  id: 5,
                  name: "SHEGLAM Beauty Pick",
                  price: 1490,
                  image: product5,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="glam-card">
            <div className="glam-discount">20% OFF</div>

            <img src={product6} alt="Lip Makeup" />

            <span className="glam-tag">Lip Pick</span>

            <h3>Velvet Lip Color</h3>
            <p>Long Lasting Lip Color</p>

            <div className="glam-rating">
              ⭐ 4.7 <span>(98 reviews)</span>
            </div>

            <div className="glam-price-row">
              <span className="glam-old-price">৳ 1,000</span>
              <span className="glam-new-price">৳ 800</span>
            </div>

            <button
              onClick={() =>
                addToCart({
                  id: 6,
                  name: "Velvet Lip Color",
                  price: 800,
                  image: product6,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="glam-card">
            <img src={product7} alt="Eye Makeup" />

            <span className="glam-tag">Eye Pick</span>

            <h3>Eye Makeup Essential</h3>
            <p>For a Bold Eye Look</p>

            <div className="glam-rating">
              ⭐ 4.9 <span>(121 reviews)</span>
            </div>

            <div className="glam-price">
              ৳ 990
            </div>

            <button
              onClick={() =>
                addToCart({
                  id: 7,
                  name: "Eye Makeup Essential",
                  price: 990,
                  image: product7,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="glam-card">
            <div className="glam-discount">30% OFF</div>

            <img src={deal4} alt="Lip Beauty Deal" />

            <span className="glam-tag">Hot Deal</span>

            <h3>Statement Lip Color</h3>
            <p>Bold & Glamorous Finish</p>

            <div className="glam-rating">
              ⭐ 4.6 <span>(76 reviews)</span>
            </div>

            <div className="glam-price-row">
              <span className="glam-old-price">৳ 1,200</span>
              <span className="glam-new-price">৳ 840</span>
            </div>

            <button
              onClick={() =>
                addToCart({
                  id: 8,
                  name: "Statement Lip Color",
                  price: 840,
                  image: deal4,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div
            className="glam-view-more"
            onClick={() => navigate("/products/category/makeup")}
          >
            <div>
              <h3>View More</h3>
              <p>Explore all makeup products</p>
              <span>→</span>
            </div>
          </div>
        </div>
      </section>

      <section className="brand-section">
        <div className="section-heading">
          <h2>✨ Explore Our Top Brands</h2>
          <p>Shop your favorite beauty brands</p>
        </div>

        <div className="brand-scroll">
          <button
            className="brand-card"
            onClick={() => navigate("/products/brand/sheglam")}
          >
            <img src={bannerSheglam} alt="SHEGLAM" />
            <h3>SHEGLAM</h3>
          </button>

          <button
            className="brand-card"
            onClick={() => navigate("/products/brand/skin1004")}
          >
            <img src={bannerSkin1004} alt="SKIN1004" />
            <h3>SKIN1004</h3>
          </button>

          <button
            className="brand-card"
            onClick={() => navigate("/products/brand/cetaphil")}
          >
            <img src={bannerCetaphil} alt="Cetaphil" />
            <h3>Cetaphil</h3>
          </button>

          <button
            className="brand-card"
            onClick={() => navigate("/products/brand/bioderma")}
          >
            <img src={bannerBioderma} alt="Bioderma" />
            <h3>Bioderma</h3>
          </button>
        </div>
      </section>

      <section className="popular-section">
        <div className="section-heading">
          <h2>🔥 Popular Right Now</h2>
          <p>Trending beauty picks loved by shoppers</p>
        </div>

        <div className="product-scroll">
          <div className="product-card">
            <img src={product1} alt="Cetaphil Cleanser" />
            <h3>Cetaphil Gentle Cleanser</h3>
            <p className="product-type">Sensitive & Dry Skin</p>

            <div className="rating">
              ⭐ 4.8 <span>(124 reviews)</span>
            </div>

            <h4>৳ 1,650</h4>

            <button
              onClick={() =>
                addToCart({
                  id: 9,
                  name: "Cetaphil Gentle Cleanser",
                  price: 1650,
                  image: product1,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={product2} alt="Bioderma Product" />
            <h3>Bioderma Skin Care</h3>
            <p className="product-type">Gentle Daily Care</p>

            <div className="rating">
              ⭐ 4.7 <span>(86 reviews)</span>
            </div>

            <h4>৳ 1,950</h4>

            <button
              onClick={() =>
                addToCart({
                  id: 10,
                  name: "Bioderma Skin Care",
                  price: 1950,
                  image: product2,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={product3} alt="Face Cleanser" />
            <h3>Daily Face Cleanser</h3>
            <p className="product-type">Deep Cleansing</p>

            <div className="rating">
              ⭐ 4.6 <span>(72 reviews)</span>
            </div>

            <h4>৳ 1,250</h4>

            <button
              onClick={() =>
                addToCart({
                  id: 11,
                  name: "Daily Face Cleanser",
                  price: 1250,
                  image: product3,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={product4} alt="Shampoo" />
            <h3>Repair & Care Shampoo</h3>
            <p className="product-type">For Damaged Hair</p>

            <div className="rating">
              ⭐ 4.9 <span>(210 reviews)</span>
            </div>

            <h4>৳ 1,350</h4>

            <button
              onClick={() =>
                addToCart({
                  id: 12,
                  name: "Repair & Care Shampoo",
                  price: 1350,
                  image: product4,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={product5} alt="SHEGLAM Makeup" />
            <h3>SHEGLAM Beauty Pick</h3>
            <p className="product-type">Makeup Essential</p>

            <div className="rating">
              ⭐ 4.8 <span>(145 reviews)</span>
            </div>

            <h4>৳ 1,490</h4>

            <button
              onClick={() =>
                addToCart({
                  id: 13,
                  name: "SHEGLAM Beauty Pick",
                  price: 1490,
                  image: product5,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={product6} alt="Lip Product" />
            <h3>Velvet Lip Color</h3>
            <p className="product-type">Long Lasting Lip</p>

            <div className="rating">
              ⭐ 4.5 <span>(67 reviews)</span>
            </div>

            <h4>৳ 850</h4>

            <button
              onClick={() =>
                addToCart({
                  id: 14,
                  name: "Velvet Lip Color",
                  price: 850,
                  image: product6,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={product7} alt="Eye Makeup" />
            <h3>Eye Makeup Essential</h3>
            <p className="product-type">Bold Eye Look</p>

            <div className="rating">
              ⭐ 4.7 <span>(93 reviews)</span>
            </div>

            <h4>৳ 990</h4>

            <button
              onClick={() =>
                addToCart({
                  id: 15,
                  name: "Eye Makeup Essential",
                  price: 990,
                  image: product7,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={product8} alt="Moisturizer" />
            <h3>Hydrating Moisturizer</h3>
            <p className="product-type">Dry & Dehydrated Skin</p>

            <div className="rating">
              ⭐ 4.9 <span>(178 reviews)</span>
            </div>

            <h4>৳ 1,550</h4>

            <button
              onClick={() =>
                addToCart({
                  id: 16,
                  name: "Hydrating Moisturizer",
                  price: 1550,
                  image: product8,
                })
              }
            >
              Add to Cart
            </button>
          </div>
        </div>
      </section>

      <section className="deal-section">
        <div className="section-heading">
          <h2>💖 Hot Deals & Discounts</h2>
          <p>Limited-time offers on beauty favorites</p>
        </div>

        <div className="deal-scroll">
          <div className="deal-card">
            <div className="discount-badge">25% OFF</div>
            <img src={deal1} alt="SHEGLAM Deal" />
            <h3>SHEGLAM Beauty Pick</h3>

            <div className="deal-price">
              <span className="old-price">৳ 1,600</span>
              <span className="new-price">৳ 1,200</span>
            </div>

            <button>Shop Now</button>
          </div>

          <div className="deal-card">
            <div className="discount-badge">20% OFF</div>
            <img src={deal2} alt="Cetaphil Deal" />
            <h3>Cetaphil Skincare</h3>

            <div className="deal-price">
              <span className="old-price">৳ 2,000</span>
              <span className="new-price">৳ 1,600</span>
            </div>

            <button>Shop Now</button>
          </div>

          <div className="deal-card">
            <div className="discount-badge">15% OFF</div>
            <img src={deal3} alt="Bioderma Deal" />
            <h3>Bioderma Essential</h3>

            <div className="deal-price">
              <span className="old-price">৳ 2,300</span>
              <span className="new-price">৳ 1,955</span>
            </div>

            <button>Shop Now</button>
          </div>

          <div className="deal-card">
            <div className="discount-badge">30% OFF</div>
            <img src={deal4} alt="Lip Deal" />
            <h3>Velvet Lip Color</h3>

            <div className="deal-price">
              <span className="old-price">৳ 1,000</span>
              <span className="new-price">৳ 700</span>
            </div>

            <button>Shop Now</button>
          </div>

          <div className="deal-card">
            <div className="discount-badge">18% OFF</div>
            <img src={deal5} alt="Haircare Deal" />
            <h3>Hair Repair Shampoo</h3>

            <div className="deal-price">
              <span className="old-price">৳ 1,500</span>
              <span className="new-price">৳ 1,230</span>
            </div>

            <button>Shop Now</button>
          </div>

          <div className="deal-card">
            <div className="discount-badge">22% OFF</div>
            <img src={deal6} alt="Skin Deal" />
            <h3>Skin Care Favorite</h3>

            <div className="deal-price">
              <span className="old-price">৳ 1,800</span>
              <span className="new-price">৳ 1,404</span>
            </div>

            <button>Shop Now</button>
          </div>
        </div>
      </section>

      <section className="concern-section">
        <div className="section-heading">
          <h2>💗 Shop by Concern</h2>
          <p>Find products based on what you need</p>
        </div>

        <div className="concern-scroll">
          <button
            className="concern-card"
            onClick={() => navigate("/products/concern/hairfall")}
          >
            <img src={hairfallBanner} alt="Hair Fall" />

            <div className="concern-overlay">
              <h3>Hair Fall</h3>
              <p>Explore Hair Fall Care</p>
            </div>
          </button>

          <button
            className="concern-card"
            onClick={() => navigate("/products/concern/dandruff")}
          >
            <img src={dandruffBanner} alt="Dandruff" />

            <div className="concern-overlay">
              <h3>Dandruff</h3>
              <p>Explore Dandruff Care</p>
            </div>
          </button>

          <button
            className="concern-card"
            onClick={() => navigate("/products/concern/acne")}
          >
            <img src={acneBanner} alt="Acne" />

            <div className="concern-overlay">
              <h3>Acne Care</h3>
              <p>Explore Acne Products</p>
            </div>
          </button>

          <button
            className="concern-card"
            onClick={() => navigate("/products/concern/suntan")}
          >
            <img src={suntanBanner} alt="Sun Tan" />

            <div className="concern-overlay">
              <h3>Sun Tan</h3>
              <p>Explore Tan Care</p>
            </div>
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-column">
            <h3>GlowKart</h3>
            <p>
              Your destination for beauty, skincare, haircare and personal
              care. Shop products based on your needs and concerns.
            </p>
          </div>

          <div className="footer-column">
            <h3>About</h3>
            <p>About GlowKart</p>
            <p>Our Story</p>
            <p>Beauty Guide</p>
            <p>Terms & Conditions</p>
          </div>

          <div className="footer-column">
            <h3>Customer Care</h3>
            <p>Contact Us</p>
            <p>FAQ</p>
            <p>Shipping & Delivery</p>
            <p>Return & Cancellation</p>
            <p>Privacy Policy</p>
          </div>

          <div className="footer-column">
            <h3>Contact</h3>
            <p>📞 +880 1XXXXXXXXX</p>
            <p>✉ support@glowkart.com</p>
            <p>📍 Dhaka, Bangladesh</p>
          </div>
        </div>

        <div className="footer-extra">
          <div>
            <h4>🚚 Nationwide Delivery</h4>
            <p>Delivery available across Bangladesh</p>
          </div>

          <div>
            <h4>🔒 Secure Shopping</h4>
            <p>Safe and simple checkout experience</p>
          </div>

          <div>
            <h4>✨ Beauty For Everyone</h4>
            <p>Skincare, makeup, haircare and personal care</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 GlowKart. All Rights Reserved.</p>

          <p>
            Facebook &nbsp; | &nbsp; Instagram &nbsp; | &nbsp; YouTube
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  const [cart, setCartState] = useState(() => {
    try {
      const savedCart = localStorage.getItem("glowkartCart");

      if (savedCart) {
        return JSON.parse(savedCart);
      }

      return [];
    } catch {
      return [];
    }
  });

  const setCart = (update) => {
    setCartState((currentCart) => {
      const updatedCart =
        typeof update === "function"
          ? update(currentCart)
          : update;

      localStorage.setItem(
        "glowkartCart",
        JSON.stringify(updatedCart)
      );

      return updatedCart;
    });
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            cart={cart}
            setCart={setCart}
          />
        }
      />

      <Route
        path="/products/:type/:value"
        element={
          <ProductList
            cart={cart}
            setCart={setCart}
          />
        }
      />

      <Route
        path="/cart"
        element={
          <Cart
            cart={cart}
            setCart={setCart}
          />
        }
      />

      <Route
        path="/checkout"
        element={
          <Checkout
            cart={cart}
            setCart={setCart}
          />
        }
      />

      <Route
        path="/order-success"
        element={<OrderSuccess />}
      />

      <Route
        path="/login"
        element={<Login />}
      />
      <Route
  path="/signup"
  element={<Signup />}
/>
<Route
  path="/admin-login"
  element={<AdminLogin />}
/>
<Route
  path="/admin/orders"
  element={<AdminOrders />}
/>
    </Routes>
  );
}

export default App;