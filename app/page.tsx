
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const CART_KEY = "aston-demo-cart";
const TIKTOK_URL = "https://www.tiktok.com/@dw_alton";

const categories = [
  { name: "Women's Fashion", description: "Fashion with personality", image: "/brand/4.JPG" },
  { name: "Men's Fashion", description: "Confidence in every look", image: "/brand/3.JPG" },
  { name: "Children's Fashion", description: "Style for the next generation", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800" },
  { name: "Shoes", description: "Step out in style", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800" },
  { name: "Accessories", description: "Complete your look", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800" },
  { name: "Modest Wear", description: "Elegance with confidence", image: "/brand/8.JPG" },
  { name: "Couples & Family", description: "Style worth sharing", image: "/brand/1.JPG" },
  { name: "Lifestyle & Community", description: "More than fashion", image: "/brand/45.JPG" },
];

const products = [
  { id: 1, name: "Aston Men's Signature Look", category: "Men's Fashion", price: 85000, image: "/brand/2.JPG", tag: "ASTON SIGNATURE" },
  { id: 2, name: "Dalton Classic Look", category: "Men's Fashion", price: 120000, image: "/brand/3.JPG", tag: "CLASSIC STYLE" },
  { id: 3, name: "Women's Creative Collection", category: "Women's Fashion", price: 95000, image: "/brand/4.JPG", tag: "NEW COLLECTION" },
  { id: 4, name: "Aston Women's Style", category: "Women's Fashion", price: 110000, image: "/brand/8.JPG", tag: "ASTON STYLE" },
  { id: 5, name: "Children's Everyday Style", category: "Children's Fashion", price: 65000, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800", tag: "EVERYDAY STYLE" },
  { id: 6, name: "Classic Sneakers", category: "Shoes", price: 120000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800", tag: "FOOTWEAR" },
  { id: 7, name: "Fashion Accessories", category: "Accessories", price: 45000, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800", tag: "ACCESSORIES" },
  { id: 8, name: "Aston Modest Style", category: "Modest Wear", price: 90000, image: "/brand/8.JPG", tag: "MODEST COLLECTION" },
  { id: 9, name: "Couples Fashion Inspiration", category: "Couples & Family", price: 150000, image: "/brand/1.JPG", tag: "TOGETHER IN STYLE" },
  { id: 10, name: "Aston Lifestyle Collection", category: "Lifestyle & Community", price: 85000, image: "/brand/58.JPG", tag: "LIFESTYLE" },
];

const campaigns = [
  {
    title: "Fashion Beyond Borders",
    description: "Proudly starting in Uganda, with a vision to serve customers across the world.",
    image: "/brand/aston-collection-promo.webp",
  },
  {
    title: "Our Brand. Our Vision.",
    description: "Discover the creativity and inspiration behind Aston Fashions.",
    image: "/brand/aston-brand-vision.webp",
  },
  {
    title: "Aston Creative Collection",
    description: "Explore fashion, creativity and individuality.",
    image: "/brand/aston-collection-graphic.webp",
  },
];

const brandArt = [
  "/brand/aston-creative-photography.webp",
  "/brand/aston-emblem.webp",
  "/brand/aston-standout-artwork.webp",
];

function money(amount: number) {
  return `UGX ${amount.toLocaleString("en-UG")}`;
}

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<number[]>([]);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(
            parsed.filter((id) =>
              products.some((product) => product.id === id)
            )
          );
        }
      }
    } catch {
      setCart([]);
    }

    setCartLoaded(true);
  }, []);

  useEffect(() => {
    if (cartLoaded) {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }
  }, [cart, cartLoaded]);

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  function chooseCategory(category: string) {
    setActiveCategory(category);
    document.getElementById("shop")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function addToCart(id: number) {
    setCart((current) => [...current, id]);
    setNotice("Product added to your shopping bag.");

    window.setTimeout(() => setNotice(""), 2500);
  }

  return (
    <main>
      <header className="header">
        <div className="header-inner">
          <Link href="/" className="logo">
            ASTON <span>FASHIONS</span>
            <small>FASHION BEYOND BORDERS</small>
          </Link>

          <nav>
            <a href="#home">Home</a>
            <a href="#categories">Collections</a>
            <a href="#shop">Shop</a>
            <Link href="/about">Our Story</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <div className="header-actions">
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="tiktok-link"
              aria-label="Visit Aston Fashions on TikTok"
            >
              TikTok ↗
            </a>

            <Link href="/checkout" className="bag-link">
              BAG <span>{cart.length}</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">ASTON FASHIONS WORLDWIDE</p>
          <h1>Fashion Beyond Borders.</h1>
          <p className="hero-description">
            Discover your style. Express your individuality.
            Experience fashion with Aston Fashions.
          </p>
          <a href="#shop" className="gold-button">
            EXPLORE COLLECTION
          </a>
        </div>
      </section>

      <section className="intro">
        <p className="eyebrow">WELCOME TO ASTON FASHIONS</p>
        <h2>Style That Speaks For You</h2>
        <p>
          Proudly starting in Uganda, with a vision to serve
          customers across the world. Explore fashion for every
          occasion, personality and lifestyle.
        </p>
      </section>

      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE OUR WORLD</p>
          <h2>Shop By Category</h2>
          <p>Find the style that expresses you.</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <button
              className="category-card"
              key={category.name}
              onClick={() => chooseCategory(category.name)}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>
              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span>EXPLORE COLLECTION →</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="section shop-section" id="shop">
        <div className="section-heading">
          <p className="eyebrow">THE ASTON COLLECTION</p>
          <h2>Featured Collections</h2>
          <p>Discover selected styles from Aston Fashions.</p>
        </div>

        <div className="shop-tools">
          <input
            type="search"
            placeholder="Search products or categories..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={activeCategory}
            onChange={(event) => setActiveCategory(event.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {notice && <div className="notice">{notice}</div>}

        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <Link
                href={`/product/${product.id}`}
                className="product-detail-link"
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span>{product.tag}</span>
                </div>

                <p className="product-category">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="price">{money(product.price)}</p>
              </Link>

              <button
                className="add-button"
                onClick={() => addToCart(product.id)}
              >
                ADD TO BAG +
              </button>
            </article>
          ))}
        </div>

        {visibleProducts.length === 0 && (
          <p className="no-products">
            No products found. Try another search or category.
          </p>
        )}
      </section>

      <section className="campaign-section">
        <div className="section-heading">
          <p className="eyebrow">THE ASTON EXPERIENCE</p>
          <h2>More Than Fashion</h2>
        </div>

        <div className="campaign-grid">
          {campaigns.map((campaign) => (
            <article className="campaign-card" key={campaign.title}>
              <img src={campaign.image} alt={campaign.title} />
              <div>
                <h3>{campaign.title}</h3>
                <p>{campaign.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-content">
          <p className="eyebrow">OUR STORY</p>
          <h2>Welcome to the World of Aston.</h2>
          <p>
            Aston Fashions is built around creativity,
            confidence and the freedom to express your own style.
            From Uganda to the world, our vision is to make
            fashion accessible and inspiring.
          </p>
          <Link href="/about" className="gold-button">
            DISCOVER ASTON
          </Link>
        </div>

        <div className="brand-art-grid">
          {brandArt.map((image) => (
            <div className="brand-art" key={image}>
              <img src={image} alt="Aston Fashions brand artwork" />
            </div>
          ))}
        </div>
      </section>

      <section className="social-band">
        <p className="eyebrow">ASTON FASHIONS WORLDWIDE</p>
        <h2>Your Style. Your Story. Your Aston.</h2>
        <a href="#shop" className="gold-button">
          SHOP THE COLLECTION
        </a>
        <a
          href={TIKTOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="social-tiktok"
        >
          FOLLOW ASTON FASHIONS ON TIKTOK ↗
        </a>
      </section>

      <footer className="footer">
        <Link href="/" className="logo footer-logo">
          ASTON <span>FASHIONS</span>
          <small>FASHION BEYOND BORDERS</small>
        </Link>
        <p>Fashion Beyond Borders.</p>
        <div className="footer-links">
          <Link href="/about">About Us</Link>
          <Link href="/delivery">Delivery & Returns</Link>
          <Link href="/contact">Contact Us</Link>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
        </div>
        <p>© {new Date().getFullYear()} Aston Fashions. All rights reserved.</p>
      </footer>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        main {
          width: 100%;
          overflow-x: clip;
          background: #f7f4ed;
          color: #191714;
          min-height: 100vh;
          position: relative;
        }

        .header {
          width: 100%;
          background: #11100e;
          color: #fff;
          padding: 15px 4%;
          position: sticky;
          top: 0;
          z-index: 20;
          border-bottom: 1px solid #a9824d;
        }

        .header-inner {
          width: 100%;
          max-width: 1450px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .logo {
          display: block;
          color: #d2ad78;
          font-size: 22px;
          font-weight: 900;
          letter-spacing: 2px;
          text-decoration: none;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .logo span {
          color: #fff;
          font-weight: 400;
        }

        .logo small {
          display: block;
          color: #e0bd72;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-top: 6px;
        }

        nav {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        nav a {
          color: #eee8dc;
          font-size: 12px;
          text-decoration: none;
          white-space: nowrap;
        }

        nav a:hover,
        .footer-links a:hover {
          color: #d2ad78;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .tiktok-link {
          color: #d2ad78;
          font-size: 12px;
          font-weight: bold;
          text-decoration: none;
          white-space: nowrap;
        }

        .tiktok-link:hover {
          color: #fff;
        }

        .bag-link {
          color: #d2ad78;
          border: 1px solid #b58b55;
          padding: 10px 12px;
          text-decoration: none;
          font-size: 11px;
          letter-spacing: 1px;
          white-space: nowrap;
        }

        .bag-link span {
          background: #b58b55;
          color: #111;
          padding: 3px 7px;
          margin-left: 5px;
        }

        .hero {
          width: 100%;
          min-height: 560px;
          display: flex;
          align-items: center;
          padding: 80px 9%;
          background:
            linear-gradient(90deg, rgba(10, 9, 8, .88), rgba(10, 9, 8, .3)),
            url("/brand/aston-collection-promo.webp") center/cover;
          color: #fff;
        }

        .hero-content {
          max-width: 650px;
        }

        .eyebrow {
          color: #b58b55;
          font-size: 11px;
          letter-spacing: 2.5px;
          font-weight: bold;
        }

        .hero h1 {
          font: 64px/1.08 Georgia, serif;
          margin: 18px 0;
          color: #f7f2e8;
        }

        .hero-description {
          max-width: 490px;
          color: #e2ddd4;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        .gold-button {
          display: inline-block;
          padding: 14px 24px;
          background: #b58b55;
          color: #171614;
          text-decoration: none;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 1.2px;
          border: 1px solid #b58b55;
          transition: .2s ease;
        }

        .gold-button:hover {
          background: transparent;
          color: #d2ad78;
        }

        .intro {
          text-align: center;
          max-width: 760px;
          margin: auto;
          padding: 75px 25px;
        }

        .intro h2,
        .section-heading h2,
        .about-content h2,
        .social-band h2 {
          font: 38px Georgia, serif;
          margin: 12px 0;
        }

        .intro > p:last-child,
        .section-heading > p:last-child {
          color: #71695e;
          line-height: 1.8;
        }

        .section {
          padding: 65px 6%;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 35px;
        }

        .category-grid {
          max-width: 1350px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
        }

        .category-card {
          padding: 0;
          border: 0;
          background: #171614;
          color: #fff;
          text-align: left;
          cursor: pointer;
          overflow: hidden;
        }

        .category-image {
          height: 240px;
          overflow: hidden;
          background: #25221e;
        }

        .category-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .4s;
        }

        .category-card:hover img {
          transform: scale(1.05);
        }

        .category-info {
          padding: 17px;
          border-top: 1px solid #b58b55;
        }

        .category-info h3 {
          font: 21px Georgia, serif;
          margin: 0 0 7px;
          color: #f8f5ef;
        }

        .category-info p {
          color: #c4b9a8;
          font-size: 12px;
        }

        .category-info span {
          display: inline-block;
          margin-top: 8px;
          color: #d2ad78;
          font-size: 10px;
          letter-spacing: 1px;
        }

        .shop-section {
          background: #eae5db;
        }

        .shop-tools {
          max-width: 900px;
          margin: 0 auto 35px;
          display: flex;
          gap: 15px;
        }

        .shop-tools input,
        .shop-tools select {
          min-width: 0;
          flex: 1;
          padding: 14px;
          border: 1px solid #c9b99e;
          background: #fff;
          color: #222;
          outline: none;
        }

        .notice {
          max-width: 900px;
          margin: 0 auto 20px;
          padding: 13px;
          background: #171614;
          color: #d2ad78;
          text-align: center;
        }

        .product-grid {
          max-width: 1400px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px 18px;
        }

        .product-card {
          min-width: 0;
          padding: 12px;
          background: #171614;
          border: 1px solid rgba(181, 139, 85, .55);
          color: #f8f5ef;
          transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease;
        }

        .product-card:hover {
          transform: translateY(-5px);
          border-color: #d2ad78;
          box-shadow: 0 12px 28px rgba(0, 0, 0, .2);
        }

        .product-detail-link {
          display: block;
          color: inherit;
          text-decoration: none;
        }

        .product-detail-link:hover h3 {
          color: #d2ad78;
        }

        .product-image {
          position: relative;
          height: 300px;
          overflow: hidden;
          background: #24211d;
        }

        .product-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .4s;
        }

        .product-image:hover img {
          transform: scale(1.04);
        }

        .product-image span {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 7px 10px;
          background: #b58b55;
          color: #171614;
          font-size: 10px;
          letter-spacing: .5px;
        }

        .product-category {
          margin: 14px 0 6px;
          color: #c3a477;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1.2px;
        }

        .product-card h3 {
          min-height: 48px;
          margin: 8px 0;
          color: #f8f5ef;
          font: 19px/1.35 Georgia, serif;
        }

        .price {
          margin: 10px 0 14px;
          color: #d2ad78;
          font-weight: bold;
        }

        .add-button {
          width: 100%;
          padding: 13px 12px;
          border: 1px solid #b58b55;
          background: #b58b55;
          color: #171614;
          font-weight: bold;
          letter-spacing: .7px;
          cursor: pointer;
          transition: background .2s ease, color .2s ease;
        }

        .add-button:hover {
          background: #171614;
          color: #d2ad78;
        }

        .no-products {
          text-align: center;
          padding: 35px;
          color: #62594e;
        }

        .campaign-section {
          padding: 75px 6%;
          background: #171614;
          color: #fff;
        }

        .campaign-section .section-heading h2 {
          color: #f8f5ef;
        }

        .campaign-grid {
          max-width: 1350px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .campaign-card {
          background: #24211d;
          border: 1px solid #80623d;
        }

        .campaign-card img {
          display: block;
          width: 100%;
          height: 260px;
          object-fit: cover;
        }

        .campaign-card div {
          padding: 20px;
        }

        .campaign-card h3 {
          color: #d2ad78;
          font: 23px Georgia, serif;
        }

        .campaign-card p {
          color: #d0c7b9;
          font-size: 13px;
          line-height: 1.7;
        }

        .about-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 45px;
          padding: 85px 8%;
          background: #f7f4ed;
        }

        .about-content p:not(.eyebrow) {
          line-height: 1.9;
          color: #71695e;
          margin-bottom: 25px;
        }

        .brand-art-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 13px;
        }

        .brand-art {
          background: #171614;
          overflow: hidden;
          border: 1px solid #b58b55;
        }

        .brand-art img {
          display: block;
          width: 100%;
          height: 190px;
          object-fit: cover;
        }

        .brand-art:last-child {
          grid-column: span 2;
        }

        .brand-art:last-child img {
          height: 220px;
        }

        .social-band {
          text-align: center;
          padding: 65px 20px;
          background: #171614;
          color: #fff;
        }

        .social-band h2 {
          color: #f8f5ef;
          margin-bottom: 25px;
        }

        .social-tiktok {
          display: block;
          width: fit-content;
          margin: 22px auto 0;
          color: #d2ad78;
          font-size: 12px;
          font-weight: bold;
          letter-spacing: 1px;
          text-decoration: none;
        }

        .social-tiktok:hover {
          color: #fff;
        }

        .footer {
          padding: 35px 20px;
          background: #0d0c0b;
          color: #c5b9a7;
          text-align: center;
          border-top: 1px solid #80623d;
        }

        .footer-logo {
          display: inline-block;
          margin-bottom: 10px;
        }

        .footer p {
          font-size: 12px;
          line-height: 1.8;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 22px;
          margin: 20px 0;
        }

        .footer-links a {
          color: #d2ad78;
          text-decoration: none;
          font-size: 12px;
        }

        @media (max-width: 1100px) {
          .header-inner {
            flex-wrap: wrap;
          }

          nav {
            gap: 14px;
          }

          .category-grid,
          .product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .hero h1 {
            font-size: 50px;
          }
        }

        @media (max-width: 650px) {
          .header {
            padding: 12px 4%;
          }

          .header-inner {
            gap: 12px;
          }

          .logo {
            font-size: 18px;
          }

          .logo small {
            font-size: 7px;
            letter-spacing: 1.5px;
          }

          .header-actions {
            gap: 7px;
          }

          nav {
            order: 3;
            width: 100%;
            justify-content: center;
            flex-wrap: wrap;
            gap: 12px 17px;
            padding: 8px 0 3px;
          }

          nav a {
            font-size: 11px;
          }

          .hero {
            min-height: 470px;
            padding: 55px 7%;
          }

          .hero h1 {
            font-size: 42px;
          }

          .intro h2,
          .section-heading h2,
          .about-content h2,
          .social-band h2 {
            font-size: 30px;
          }

          .section {
            padding: 50px 5%;
          }

          .category-grid,
          .product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 13px;
          }

          .category-image {
            height: 170px;
          }

          .category-info {
            padding: 12px;
          }

          .category-info h3 {
            font-size: 17px;
          }

          .product-card {
            padding: 8px;
          }

          .product-image {
            height: 210px;
          }

          .product-card h3 {
            font-size: 16px;
            min-height: 44px;
          }

          .product-image span {
            font-size: 8px;
            padding: 6px;
          }

          .add-button {
            font-size: 10px;
            padding: 11px 5px;
          }

          .shop-tools {
            flex-direction: column;
          }

          .campaign-grid {
            grid-template-columns: 1fr;
          }

          .campaign-card img {
            height: 230px;
          }

          .about-section {
            grid-template-columns: 1fr;
            padding: 60px 7%;
          }

          .brand-art img {
            height: 140px;
          }

          .brand-art:last-child img {
            height: 170px;
          }
        }
      `}</style>
    </main>
  );
}
