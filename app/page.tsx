
"use client";

import { useMemo, useState } from "react";

const categories = [
  {
    name: "Women's Fashion",
    description: "Fashion with personality",
    image: "/brand/4.JPG",
  },
  {
    name: "Men's Fashion",
    description: "Confidence in every look",
    image: "/brand/3.JPG",
  },
  {
    name: "Children's Fashion",
    description: "Style for the next generation",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900",
  },
  {
    name: "Shoes",
    description: "Step out in style",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
  },
  {
    name: "Accessories",
    description: "The finishing touch",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900",
  },
  {
    name: "Modest Wear",
    description: "Elegance and confidence",
    image: "/brand/8.JPG",
  },
  {
    name: "Couples & Family",
    description: "Create your style together",
    image: "/brand/1.JPG",
  },
  {
    name: "Lifestyle & Community",
    description: "More than fashion",
    image: "/brand/45.JPG",
  },
];

const products = [
  {
    id: 1,
    name: "Aston Men's Signature Look",
    category: "Men's Fashion",
    price: 85000,
    image: "/brand/2.JPG",
    tag: "Aston inspiration",
  },
  {
    id: 2,
    name: "Dalton Classic Look",
    category: "Men's Fashion",
    price: 120000,
    image: "/brand/3.JPG",
    tag: "Featured look",
  },
  {
    id: 3,
    name: "Women's Creative Collection",
    category: "Women's Fashion",
    price: 95000,
    image: "/brand/4.JPG",
    tag: "Aston inspiration",
  },
  {
    id: 4,
    name: "Aston Women's Style",
    category: "Women's Fashion",
    price: 110000,
    image: "/brand/8.JPG",
    tag: "Featured look",
  },
  {
    id: 5,
    name: "Children's Everyday Style",
    category: "Children's Fashion",
    price: 65000,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900",
    tag: "Collection inspiration",
  },
  {
    id: 6,
    name: "Classic Sneakers",
    category: "Shoes",
    price: 120000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    tag: "Popular style",
  },
  {
    id: 7,
    name: "Fashion Accessories",
    category: "Accessories",
    price: 45000,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900",
    tag: "Finishing touch",
  },
  {
    id: 8,
    name: "Aston Modest Style",
    category: "Modest Wear",
    price: 90000,
    image: "/brand/8.JPG",
    tag: "Aston inspiration",
  },
  {
    id: 9,
    name: "Couples Fashion Inspiration",
    category: "Couples & Family",
    price: 150000,
    image: "/brand/1.JPG",
    tag: "Together in style",
  },
  {
    id: 10,
    name: "Aston Lifestyle Collection",
    category: "Lifestyle & Community",
    price: 85000,
    image: "/brand/58.JPG",
    tag: "Aston Collection",
  },
];

const campaigns = [
  {
    src: "/brand/6.JPG",
    title: "Join Our Team",
    description:
      "Aston Collection is building a creative community.",
  },
  {
    src: "/brand/1.JPG",
    title: "Style Together",
    description:
      "Celebrating coordinated looks and personal expression.",
  },
  {
    src: "/brand/4.JPG",
    title: "Creative Expression",
    description:
      "Fashion with confidence and character.",
  },
  {
    src: "/brand/58.JPG",
    title: "The Aston Collection",
    description:
      "Our collection and creative direction.",
  },
  {
    src: "/brand/45.JPG",
    title: "Aston Community",
    description:
      "Celebrating style, sport and culture.",
  },
  {
    src: "/brand/2.JPG",
    title: "Aston Standout",
    description:
      "Individuality, creativity and confidence.",
  },
];

const brandArt = [
  {
    src: "/brand/aston-collection-promo.webp",
    title: "The Aston Collection",
  },
  {
    src: "/brand/aston-brand-vision.webp",
    title: "Our Vision",
  },
  {
    src: "/brand/aston-collection-graphic.webp",
    title: "Collection Graphics",
  },
  {
    src: "/brand/aston-creative-photography.webp",
    title: "Creative Expression",
  },
  {
    src: "/brand/aston-emblem.webp",
    title: "The Aston Emblem",
  },
  {
    src: "/brand/aston-standout-artwork.webp",
    title: "Stand Out",
  },
];

const money = (amount: number) =>
  `UGX ${amount.toLocaleString("en-UG")}`;

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<number[]>([]);
  const [notice, setNotice] = useState("");

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        activeCategory === "All" ||
        product.category === activeCategory;

      const searchMatch =
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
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
    setNotice("Added to your shopping bag.");
  }

  return (
    <main>
      <div className="announcement">
        ASTON COLLECTION · UGANDA · FASHION BEYOND BORDERS
      </div>

      <header className="site-header">
        <a href="/" className="brand">
          <img
            src="/brand/aston-emblem.webp"
            alt="Aston Fashions"
          />
        </a>

        <nav>
          <a href="/">Home</a>
          <a href="#categories">Categories</a>
          <a href="#shop">Shop</a>
          <a href="#campaigns">Campaigns</a>
          <a href="#story">Our Story</a>
        </nav>

        <a className="bag-link" href="#shop">
          BAG ({cart.length})
        </a>
      </header>

      <section className="hero">
        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">
            THE ASTON COLLECTION · UGANDA
          </p>

          <h1>
            Own your style.
            <br />
            <em>Stand out.</em>
          </h1>

          <p>
            Fashion for every moment, every personality
            and every generation.
          </p>

          <a className="gold-button" href="#categories">
            Explore the collection
          </a>
        </div>
      </section>

      <section className="intro" id="story">
        <p className="eyebrow">WELCOME TO ASTON FASHIONS</p>

        <h2>
          More than fashion. <em>A statement.</em>
        </h2>

        <p>
          Proudly starting in Uganda, with a vision to serve
          customers across the world.
        </p>
      </section>

      <section className="section" id="categories">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FIND YOUR EXPRESSION</p>
            <h2>Explore our collections</h2>
          </div>

          <p>Discover a style for every occasion.</p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <button
              className="category-card"
              key={category.name}
              onClick={() => chooseCategory(category.name)}
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
              />

              <span className="category-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="category-caption">
                <strong>{category.name}</strong>
                <small>{category.description}</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE ASTON EDIT</p>
            <h2>Featured collections</h2>
          </div>

          <p>Discover something made for your moment.</p>
        </div>

        <div className="shop-tools">
          <div className="filters">
            {[
              "All",
              ...categories.map((category) => category.name),
            ].map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "filter active"
                    : "filter"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <input
            className="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search the collection..."
            aria-label="Search products"
          />
        </div>

        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}

        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

                <span>{product.tag}</span>
              </div>

              <p className="product-category">
                {product.category}
              </p>

              <h3>{product.name}</h3>

              <p className="price">
                {money(product.price)}
              </p>

              <button
                className="add-button"
                onClick={() => addToCart(product.id)}
              >
                + Add to bag
              </button>
            </article>
          ))}
        </div>

        {visibleProducts.length === 0 && (
          <p className="empty-message">
            No products found. Try another search.
          </p>
        )}

        <p className="demo-note">
          Product photographs and prices are illustrative
          catalogue content. Confirm actual products,
          availability and prices before accepting orders.
        </p>
      </section>

      <section className="campaign-section" id="campaigns">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ASTON CREATIVE WORLD</p>
            <h2>Campaigns & stories</h2>
          </div>

          <p>People, fashion, creativity and community.</p>
        </div>

        <div className="campaign-grid">
          {campaigns.map((campaign) => (
            <article
              className="campaign-card"
              key={campaign.title}
            >
              <img
                src={campaign.src}
                alt={campaign.title}
                loading="lazy"
              />

              <div>
                <h3>{campaign.title}</h3>
                <p>{campaign.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="brand-story">
        <div>
          <p className="eyebrow">ASTON FASHIONS WORLDWIDE</p>

          <h2>
            Fashion beyond
            <br />
            <em>borders.</em>
          </h2>

          <p>
            Proudly starting in Uganda, with a vision to serve
            customers across the world.
          </p>

          <a href="#categories" className="gold-button">
            Explore our collections
          </a>
        </div>

        <img
          src="/brand/aston-brand-vision.webp"
          alt="Aston Fashions brand vision"
          loading="lazy"
        />
      </section>

      <section className="art-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR ORIGINAL BRAND ART</p>
            <h2>Aston in focus</h2>
          </div>
        </div>

        <div className="art-grid">
          {brandArt.map((art) => (
            <article key={art.src}>
              <img
                src={art.src}
                alt={art.title}
                loading="lazy"
              />

              <h3>{art.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="social-band">
        <p className="eyebrow">
          FOLLOW THE ASTON CREATIVE JOURNEY
        </p>

        <h2>Stay connected.</h2>

        <p>
          Discover more fashion, campaigns and creative content.
        </p>

        <a
          href="https://www.tiktok.com/@dw_alton"
          target="_blank"
          rel="noopener noreferrer"
          className="gold-button"
        >
          Follow us on TikTok ↗
        </a>
      </section>

      <footer className="footer">
        <img
          src="/brand/aston-emblem.webp"
          alt="Aston Fashions"
          loading="lazy"
        />

        <p>Fashion for everyone. Style without limits.</p>

        <div>
          <a href="#categories">Categories</a>
          <a href="#shop">Shop</a>
          <a href="#campaigns">Campaigns</a>

          <a
            href="https://www.tiktok.com/@dw_alton"
            target="_blank"
            rel="noopener noreferrer"
          >
            TikTok
          </a>
        </div>

        <small>© 2026 Aston Fashions. Uganda.</small>
      </footer>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #f6f2eb;
          color: #191817;
          font-family: Arial, Helvetica, sans-serif;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button,
        input {
          font: inherit;
        }

        button {
          -webkit-tap-highlight-color: transparent;
        }

        .announcement {
          padding: 11px;
          text-align: center;
          background: #111;
          color: #d7bd91;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .site-header {
          min-height: 85px;
          padding: 12px 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background: #f8f5ef;
          border-bottom: 1px solid #e6dfd3;
        }

        .brand {
          width: 160px;
          height: 62px;
          flex-shrink: 0;
        }

        .brand img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        nav {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          font-size: 12px;
        }

        nav a:hover,
        .footer a:hover {
          color: #a77b43;
        }

        .bag-link {
          padding: 12px 16px;
          border: 1px solid #b48a52;
          font-size: 11px;
          white-space: nowrap;
        }

        .hero {
          min-height: 570px;
          position: relative;
          display: flex;
          align-items: center;
          padding: 70px 10%;
          color: white;
          background:
            #171615
            url("/brand/aston-collection-promo.webp")
            center / cover no-repeat;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.83),
            rgba(0, 0, 0, 0.15)
          );
        }

        .hero-content {
          position: relative;
          max-width: 570px;
        }

        .eyebrow {
          color: #b58b55;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 2.5px;
        }

        .hero h1,
        .brand-story h2 {
          margin: 15px 0;
          font: 400 clamp(48px, 7vw, 82px)/1 Georgia, serif;
        }

        .hero h1 em,
        .brand-story em {
          color: #d2ad78;
        }

        .hero-content > p:not(.eyebrow) {
          max-width: 420px;
          line-height: 1.8;
          color: #eee;
        }

        .gold-button {
          display: inline-block;
          margin-top: 18px;
          padding: 15px 22px;
          background: #b58b55;
          color: white;
          font-size: 11px;
          letter-spacing: 1px;
          text-transform: uppercase;
          transition: background 0.2s;
        }

        .gold-button:hover {
          background: #8e683d;
        }

        .intro {
          padding: 65px 8%;
          text-align: center;
          background: #eee8dd;
        }

        .intro h2,
        .section-heading h2,
        .art-section h2 {
          margin: 8px 0;
          font: 400 clamp(30px, 4vw, 44px) Georgia, serif;
        }

        .intro h2 em {
          color: #a77b43;
        }

        .intro > p:last-child {
          color: #716b62;
          line-height: 1.8;
        }

        .section,
        .shop-section,
        .campaign-section,
        .art-section {
          padding: 75px 7%;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 20px;
          margin-bottom: 30px;
        }

        .section-heading > p {
          color: #81796e;
          font-size: 12px;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        .category-card {
          position: relative;
          height: 320px;
          padding: 0;
          overflow: hidden;
          border: 0;
          background: #ddd;
          color: white;
          text-align: left;
          cursor: pointer;
        }

        .category-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            transparent 35%,
            rgba(0, 0, 0, 0.78)
          );
        }

        .category-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }

        .category-card:hover img {
          transform: scale(1.05);
        }

        .category-number,
        .category-caption {
          position: absolute;
          z-index: 1;
        }

        .category-number {
          top: 15px;
          left: 15px;
          font-size: 12px;
        }

        .category-caption {
          bottom: 20px;
          left: 20px;
          right: 10px;
        }

        .category-caption strong {
          display: block;
          font: 22px Georgia, serif;
        }

        .category-caption small {
          display: block;
          margin-top: 7px;
        }

        .shop-section {
          background: #eae4d9;
        }

        .shop-tools {
          margin-bottom: 28px;
        }

        .filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .filter {
          padding: 9px 12px;
          border: 1px solid #cfc4b5;
          background: transparent;
          cursor: pointer;
          font-size: 10px;
        }

        .filter.active {
          background: #191817;
          color: white;
        }

        .search {
          width: 100%;
          max-width: 350px;
          margin-top: 16px;
          padding: 13px;
          border: 1px solid #d0c6b7;
          background: #fffdf9;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px 18px;
        }

        .product-card {
          min-width: 0;
        }

        .product-image {
          position: relative;
          height: 300px;
          overflow: hidden;
          background: #ddd;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }

        .product-image:hover img {
          transform: scale(1.04);
        }

        .product-image span {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 7px 10px;
          background: #f8f5ef;
          font-size: 10px;
        }

        .product-category {
          margin: 14px 0 6px;
          color: #8d8172;
          font-size: 10px;
          text-transform: uppercase;
        }

        .product-card h3 {
          font: 19px Georgia, serif;
        }

        .price {
          color: #8c673b;
          font-weight: bold;
        }

        .add-button {
          width: 100%;
          padding: 12px;
          border: 0;
          background: #191817;
          color: white;
          cursor: pointer;
        }

        .add-button:hover {
          background: #8e683d;
        }

        .notice {
          padding: 12px;
          background: #25221e;
          color: #e9d1ad;
        }

        .empty-message {
          padding: 20px 0;
        }

        .demo-note {
          margin-top: 25px;
          color: #766e63;
          font-size: 12px;
          line-height: 1.6;
        }

        .campaign-grid,
        .art-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .campaign-card {
          background: #eee8dd;
          overflow: hidden;
        }

        .campaign-card img {
          width: 100%;
          height: 330px;
          object-fit: cover;
          transition: transform 0.4s;
        }

        .campaign-card:hover img {
          transform: scale(1.03);
        }

        .campaign-card div {
          padding: 15px;
        }

        .campaign-card h3,
        .art-grid h3 {
          font: 20px Georgia, serif;
        }

        .campaign-card p {
          color: #716b62;
          font-size: 12px;
          line-height: 1.6;
        }

        .brand-story {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 35px;
          align-items: center;
          padding: 70px 8%;
          background: #171615;
          color: white;
        }

        .brand-story > div > p:not(.eyebrow) {
          max-width: 400px;
          color: #ccc;
          line-height: 1.8;
        }

        .brand-story > img {
          width: 100%;
          max-height: 430px;
          object-fit: contain;
        }

        .art-section {
          background: #f6f2eb;
        }

        .art-grid img {
          width: 100%;
          height: 280px;
          object-fit: contain;
          padding: 12px;
          background: #e9e1d5;
        }

        .social-band {
          padding: 70px 20px;
          text-align: center;
          background: #e9e1d5;
        }

        .social-band h2 {
          font: 42px Georgia, serif;
        }

        .social-band > p:not(.eyebrow) {
          color: #71695f;
        }

        .footer {
          padding: 45px 7% 25px;
          text-align: center;
          background: #111;
          color: white;
        }

        .footer > img {
          width: 150px;
          height: 75px;
          object-fit: contain;
        }

        .footer > p {
          color: #aaa197;
        }

        .footer div {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 22px;
          margin: 25px 0;
          font-size: 12px;
        }

        .footer small {
          color: #817a70;
        }

        @media (max-width: 1050px) {
          .category-grid,
          .product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 800px) {
          .site-header {
            flex-wrap: wrap;
          }

          nav {
            order: 3;
            width: 100%;
            justify-content: center;
          }

          .campaign-grid,
          .art-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .brand-story {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 540px) {
          .site-header {
            justify-content: space-between;
          }

          nav {
            gap: 12px;
            font-size: 10px;
          }

          .hero {
            min-height: 480px;
            padding: 45px 7%;
          }

          .category-grid,
          .campaign-grid,
          .art-grid,
          .product-grid {
            grid-template-columns: 1fr;
          }

          .category-card {
            height: 320px;
          }

          .product-image {
            height: 360px;
          }

          .section,
          .shop-section,
          .campaign-section,
          .art-section {
            padding: 55px 5%;
          }

          .section-heading {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
}
