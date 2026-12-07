 "use client";

import { useMemo, useState } from "react";

const categories = [
  { name: "Women's Fashion", description: "Discover your style", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900" },
  { name: "Men's Fashion", description: "Everyday confidence", image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=900" },
  { name: "Children's Fashion", description: "Style for little ones", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900" },
  { name: "Shoes", description: "Step out in style", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900" },
  { name: "Accessories", description: "Complete your look", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900" },
  { name: "Lifestyle & More", description: "Explore more possibilities", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900" },
];

const products = [
  { id: 1, name: "Classic Everyday Outfit", category: "Women's Fashion", price: 85000, image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900", tag: "Everyday style" },
  { id: 2, name: "Modern Casual Wear", category: "Men's Fashion", price: 95000, image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900", tag: "New arrival" },
  { id: 3, name: "Classic Sneakers", category: "Shoes", price: 120000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900", tag: "Popular" },
  { id: 4, name: "Fashion Accessories", category: "Accessories", price: 45000, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900", tag: "Finishing touch" },
  { id: 5, name: "Weekend Streetwear", category: "Men's Fashion", price: 110000, image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=900", tag: "Aston edit" },
  { id: 6, name: "Statement Look", category: "Women's Fashion", price: 135000, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900", tag: "Featured" },
  { id: 7, name: "Kids' Everyday Set", category: "Children's Fashion", price: 65000, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900", tag: "Made for play" },
  { id: 8, name: "Lifestyle Essential", category: "Lifestyle & More", price: 55000, image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900", tag: "Explore" },
];

const brandArt = [
  { src: "/brand/aston-collection-promo.webp", alt: "Aston Collection official artwork", title: "The Aston Collection", note: "Our signature identity" },
  { src: "/brand/aston-brand-vision.webp", alt: "Aston Fashions brand vision artwork", title: "Our Vision", note: "Fashion beyond borders" },
  { src: "/brand/aston-collection-graphic.webp", alt: "Aston Collection graphic artwork", title: "Collection Graphics", note: "Original Aston design" },
  { src: "/brand/aston-creative-photography.webp", alt: "Aston creative fashion photography", title: "Creative Expression", note: "Style with personality" },
  { src: "/brand/aston-emblem.webp", alt: "Aston emblem artwork", title: "The Emblem", note: "A mark of the collection" },
  { src: "/brand/aston-standout-artwork.webp", alt: "Aston Stand Out artwork", title: "Stand Out", note: "Be confidently yourself" },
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
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  function addToCart(productId: number) {
    setCart((current) => [...current, productId]);
    setNotice("Item added to your demo bag.");
    window.setTimeout(() => setNotice(""), 2500);
  }

  return (
    <main>
      <div className="announcement">
        <span>ASTON COLLECTION</span>
        <span>Style for everyone · Starting in Uganda, reaching the world</span>
        <span>EST. 2026</span>
      </div>

      <header className="site-header">
        <a href="/" className="brand" aria-label="Aston Fashions home">
          <img src="/brand/aston-emblem.webp" alt="Aston Collection emblem" />
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="#categories">Categories</a>
          <a href="#shop">Shop</a>
          <a href="#story">Our Story</a>
        </nav>
        <a className="bag-link" href="#shop" aria-label={`Shopping bag with ${cart.length} items`}>
          BAG <span>{cart.length}</span>
        </a>
      </header>

      <section className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">THE ASTON COLLECTION · UGANDA</p>
          <h1>Own your style.<br /><em>Stand out.</em></h1>
          <p className="hero-copy">Fashion for every moment, every personality and every generation. Discover pieces that feel like you.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#shop">Explore the collection</a>
            <a className="text-link" href="#story">Discover Aston <span>↗</span></a>
          </div>
        </div>
        <div className="hero-side-note">ASTON FASHIONS — STYLE WITHOUT LIMITS</div>
      </section>

      <section className="intro-strip" id="story">
        <div className="intro-mark">A</div>
        <div>
          <p className="eyebrow">WELCOME TO ASTON FASHIONS</p>
          <h2>More than fashion. <span>A statement.</span></h2>
        </div>
        <p className="intro-description">From everyday essentials to standout looks, explore fashion and lifestyle collections for everyone.</p>
      </section>

      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FIND YOUR EXPRESSION</p>
            <h2>Shop by category</h2>
          </div>
          <p>Six ways to find your Aston style.</p>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a href="#shop" className="category-card" key={category.name} onClick={() => setActiveCategory(category.name)}>
              <img src={category.image} alt={category.name} />
              <div className="category-number">0{index + 1}</div>
              <div className="category-caption">
                <div><h3>{category.name}</h3><p>{category.description}</p></div>
                <span className="round-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading shop-heading">
          <div>
            <p className="eyebrow">THE ASTON EDIT</p>
            <h2>Featured pieces</h2>
          </div>
          <p>Discover something made for your moment.</p>
        </div>

        <div className="shop-tools">
          <div className="filters" aria-label="Filter products by category">
            {["All", ...categories.map((category) => category.name)].map((category) => (
              <button key={category} className={activeCategory === category ? "filter active" : "filter"} onClick={() => setActiveCategory(category)}>
                {category}
              </button>
            ))}
          </div>
          <label className="search-box">
            <span>⌕</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the collection" aria-label="Search products" />
          </label>
        </div>

        {notice && <p className="notice" role="status">{notice}</p>}

        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} />
                <span className="product-tag">{product.tag}</span>
                <button className="quick-add" onClick={() => addToCart(product.id)}>+ Add to bag</button>
              </div>
              <p className="product-category">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="product-price">{money(product.price)}</p>
            </article>
          ))}
        </div>
        {visibleProducts.length === 0 && <p className="empty-state">No products match that search. Try another name or category.</p>}
        <p className="demo-note">Demo catalogue: product names, images and prices are sample content and can be edited from the management system as it is developed.</p>
      </section>

      <section className="brand-story">
        <div className="story-copy">
          <p className="eyebrow">ASTON FASHIONS WORLDWIDE</p>
          <h2>Fashion beyond<br /><em>borders.</em></h2>
          <p>Proudly starting in Uganda, with a vision to serve customers across the world. Wherever you are, bring your own style.</p>
          <a href="#categories" className="button button-outline">Explore our collections</a>
        </div>
        <div className="story-image">
          <img src="/brand/aston-brand-vision.webp" alt="Aston Fashions brand vision" />
        </div>
      </section>

      <section className="art-section" id="aston-art">
        <div className="section-heading">
          <div><p className="eyebrow">THE BRAND, IN ITS OWN WORDS</p><h2>Aston in focus</h2></div>
          <p>Original Aston artwork and creative direction.</p>
        </div>
        <div className="art-grid">
          {brandArt.map((art, index) => (
            <article className={`art-card art-card-${index + 1}`} key={art.src}>
              <div className="art-image"><img src={art.src} alt={art.alt} /></div>
              <div className="art-caption"><div><h3>{art.title}</h3><p>{art.note}</p></div><span>0{index + 1}</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="worldwide-band">
        <p className="eyebrow">ASTON FASHIONS</p>
        <h2>Style without limits.</h2>
        <p>One collection. Many expressions. Your style, your statement.</p>
        <a href="#shop" className="button button-gold">Shop featured pieces</a>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <a href="/" className="footer-brand"><img src="/brand/aston-emblem.webp" alt="Aston Collection emblem" /></a>
          <p>Fashion for everyone.<br />Style without limits.</p>
          <div className="footer-links"><a href="#categories">Categories</a><a href="#shop">Shop</a><a href="#story">Our story</a><a href="#aston-art">Aston artwork</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Aston Fashions. All rights reserved.</span><span>Made with the Aston vision · Uganda</span></div>
      </footer>

      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #f6f2eb; color: #191817; font-family: Arial, Helvetica, sans-serif; }
        a { color: inherit; text-decoration: none; }
        button, input { font: inherit; }
        .announcement { min-height: 34px; padding: 9px 5%; display: flex; justify-content: space-between; gap: 15px; background: #111; color: #d7bd91; font-size: 9px; letter-spacing: 1.7px; }
        .site-header { min-height: 88px; padding: 12px 6%; display: flex; align-items: center; justify-content: space-between; gap: 25px; background: #f8f5ef; border-bottom: 1px solid #e6dfd3; }
        .brand { display: flex; align-items: center; width: 190px; height: 66px; overflow: hidden; }
        .brand img { width: 100%; height: 100%; object-fit: contain; object-position: left center; }
        .main-nav { display: flex; align-items: center; justify-content: center; gap: clamp(16px, 3vw, 42px); font-size: 12px; letter-spacing: .5px; }
        .main-nav a:hover, .footer-links a:hover { color: #a77b43; }
        .bag-link { padding: 12px 16px; border: 1px solid #b48a52; font-size: 10px; letter-spacing: 1.5px; white-space: nowrap; }
        .bag-link span { display: inline-grid; place-items: center; margin-left: 7px; width: 20px; height: 20px; border-radius: 50%; background: #b48a52; color: #fff; }
        .hero { min-height: 590px; position: relative; display: flex; align-items: center; padding: 75px 10%; overflow: hidden; color: white; background: #171615 url("https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1900") center 38% / cover no-repeat; }
        .hero-shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(8,8,8,.88) 0%, rgba(8,8,8,.62) 48%, rgba(8,8,8,.12) 100%); }
        .hero-content { position: relative; z-index: 1; max-width: 620px; }
        .eyebrow { margin: 0 0 15px; color: #b58b55; font-size: 10px; font-weight: 700; letter-spacing: 3px; }
        .hero h1, .story-copy h2 { margin: 0; font-family: Georgia, serif; font-size: clamp(48px, 7vw, 86px); line-height: .99; letter-spacing: -2px; }
        .hero h1 em, .story-copy h2 em { color: #d2ad78; font-weight: 400; }
        .hero-copy { max-width: 420px; margin: 25px 0 30px; color: #e7e2dc; font-size: 14px; line-height: 1.9; }
        .hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 25px; }
        .button { display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 0 23px; font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; transition: .2s ease; }
        .button-gold { background: #b58b55; color: #fff; }
        .button-gold:hover { background: #987044; transform: translateY(-2px); }
        .text-link { color: #eee; font-size: 11px; letter-spacing: .8px; }
        .text-link span { color: #d2ad78; margin-left: 6px; }
        .hero-side-note { position: absolute; right: 25px; bottom: 28px; writing-mode: vertical-rl; color: rgba(255,255,255,.65); font-size: 8px; letter-spacing: 2px; }
        .intro-strip { display: grid; grid-template-columns: 75px 1.2fr 1fr; align-items: center; gap: 28px; padding: 58px 9%; background: #eee8dd; }
        .intro-mark { display: grid; place-items: center; width: 62px; height: 62px; border: 1px solid #b58b55; border-radius: 50%; color: #a77b43; font-family: Georgia, serif; font-size: 34px; }
        .intro-strip h2, .section-heading h2, .art-section h2 { margin: 0; font-family: Georgia, serif; font-size: clamp(29px, 4vw, 43px); font-weight: 400; }
        .intro-strip h2 span { color: #a77b43; font-style: italic; }
        .intro-description { max-width: 390px; margin: 0; color: #716b62; font-size: 13px; line-height: 1.9; }
        .section { padding: 82px 7%; }
        .section-heading { display: flex; align-items: end; justify-content: space-between; gap: 20px; margin-bottom: 32px; }
        .section-heading > p { margin: 0 0 5px; color: #81796e; font-size: 12px; }
        .category-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
        .category-card { position: relative; display: block; height: 355px; overflow: hidden; background: #d8d0c4; }
        .category-card::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,.75)); }
        .category-card img { width: 100%; height: 100%; object-fit: cover; transition: transform .55s ease; }
        .category-card:hover img { transform: scale(1.06); }
        .category-number { position: absolute; z-index: 1; top: 17px; left: 18px; color: #fff; font-size: 10px; letter-spacing: 2px; }
        .category-caption { position: absolute; z-index: 1; right: 20px; bottom: 20px; left: 20px; display: flex; align-items: end; justify-content: space-between; color: #fff; }
        .category-caption h3 { margin: 0 0 6px; font-family: Georgia, serif; font-size: 23px; font-weight: 400; }
        .category-caption p { margin: 0; color: #e2ddd5; font-size: 11px; }
        .round-arrow { display: grid; place-items: center; width: 35px; height: 35px; border: 1px solid rgba(255,255,255,.75); border-radius: 50%; }
        .shop-section { padding: 82px 7%; background: #eae4d9; }
        .shop-tools { display: flex; justify-content: space-between; align-items: center; gap: 18px; margin-bottom: 30px; }
        .filters { display: flex; flex-wrap: wrap; gap: 8px; }
        .filter { border: 1px solid #d0c6b7; background: transparent; padding: 9px 12px; color: #5e584f; cursor: pointer; font-size: 10px; }
        .filter.active, .filter:hover { border-color: #1b1a18; background: #1b1a18; color: #fff; }
        .search-box { display: flex; align-items: center; gap: 8px; min-width: 210px; padding: 10px 12px; background: #f8f5ef; border: 1px solid #d9d0c3; }
        .search-box span { color: #9a774b; font-size: 21px; }
        .search-box input { width: 100%; min-width: 0; border: 0; outline: 0; background: transparent; color: #222; font-size: 11px; }
        .notice { padding: 12px 15px; background: #24211d; color: #e9d1ad; font-size: 12px; }
        .product-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 22px 16px; }
        .product-card { min-width: 0; }
        .product-image-wrap { position: relative; height: 290px; overflow: hidden; background: #d8d0c4; }
        .product-image-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform .45s; }
        .product-card:hover .product-image-wrap img { transform: scale(1.04); }
        .product-tag { position: absolute; top: 13px; left: 13px; padding: 7px 9px; background: rgba(248,245,239,.92); color: #5e4a31; font-size: 9px; letter-spacing: .6px; }
        .quick-add { position: absolute; right: 12px; bottom: 12px; left: 12px; padding: 12px; border: 0; background: rgba(20,19,18,.92); color: white; cursor: pointer; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; opacity: 0; transform: translateY(8px); transition: .2s; }
        .product-card:hover .quick-add, .quick-add:focus { opacity: 1; transform: translateY(0); }
        .product-category { margin: 16px 0 7px; color: #8d8172; font-size: 9px; letter-spacing: 1.5px; text-transform: uppercase; }
        .product-card h3 { margin: 0 0 8px; font-family: Georgia, serif; font-size: 17px; font-weight: 400; }
        .product-price { margin: 0; color: #8c673b; font-size: 12px; font-weight: 700; }
        .empty-state, .demo-note { color: #766e63; font-size: 12px; line-height: 1.7; }
        .demo-note { margin: 30px 0 0; }
        .brand-story { display: grid; grid-template-columns: .9fr 1.1fr; min-height: 490px; background: #171615; color: #fff; }
        .story-copy { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; padding: 65px 10%; }
        .story-copy h2 { font-size: clamp(42px, 5vw, 64px); }
        .story-copy > p:not(.eyebrow) { max-width: 390px; margin: 22px 0 27px; color: #c9c2b8; font-size: 13px; line-height: 1.9; }
        .button-outline { border: 1px solid #b58b55; color: #e4c79e; }
        .button-outline:hover { background: #b58b55; color: white; }
        .story-image { min-height: 420px; padding: 35px; display: grid; place-items: center; background: #24211d; }
        .story-image img { display: block; width: 100%; max-height: 430px; object-fit: contain; border: 1px solid rgba(210,173,120,.4); }
        .art-section { padding: 82px 7%; background: #f6f2eb; }
        .art-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px 18px; }
        .art-card { min-width: 0; }
        .art-image { display: grid; place-items: center; height: 290px; padding: 13px; overflow: hidden; background: #e9e1d5; border: 1px solid #ded4c5; }
        .art-image img { width: 100%; height: 100%; object-fit: contain; transition: transform .35s; }
        .art-card:hover .art-image img { transform: scale(1.025); }
        .art-caption { display: flex; align-items: start; justify-content: space-between; gap: 12px; padding: 14px 2px; border-bottom: 1px solid #ded6ca; }
        .art-caption h3 { margin: 0 0 5px; font-family: Georgia, serif; font-size: 17px; font-weight: 400; }
        .art-caption p { margin: 0; color: #8a8176; font-size: 10px; }
        .art-caption > span { color: #a77b43; font-size: 10px; letter-spacing: 1px; }
        .worldwide-band { padding: 75px 20px; text-align: center; background: #e9e1d5; }
        .worldwide-band h2 { margin: 0; font-family: Georgia, serif; font-size: clamp(34px, 5vw, 52px); font-weight: 400; }
        .worldwide-band > p:not(.eyebrow) { margin: 13px 0 24px; color: #71695f; font-size: 12px; }
        .site-footer { padding: 48px 7% 20px; background: #111; color: #fff; }
        .footer-top { display: flex; align-items: center; justify-content: space-between; gap: 25px; padding-bottom: 38px; }
        .footer-brand { display: block; width: 160px; height: 75px; }
        .footer-brand img { width: 100%; height: 100%; object-fit: contain; }
        .footer-top > p { color: #aaa197; font-family: Georgia, serif; font-size: 15px; line-height: 1.6; }
        .footer-links { display: flex; flex-wrap: wrap; gap: 18px; color: #d7cfc4; font-size: 10px; }
        .footer-bottom { display: flex; justify-content: space-between; gap: 15px; padding-top: 18px; border-top: 1px solid #34302b; color: #817a70; font-size: 9px; letter-spacing: .5px; }
        @media (max-width: 850px) {
          .main-nav { gap: 14px; }
          .intro-strip { grid-template-columns: 60px 1fr; }
          .intro-description { grid-column: 2; }
          .category-grid, .art-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .product-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .brand-story { grid-template-columns: 1fr; }
          .story-image { min-height: 300px; }
          .shop-tools { align-items: stretch; flex-direction: column; }
        }
        @media (max-width: 560px) {
          .announcement { justify-content: center; text-align: center; }
          .announcement span:first-child, .announcement span:last-child { display: none; }
          .site-header { min-height: 75px; padding: 10px 5%; flex-wrap: wrap; }
          .brand { width: 135px; height: 52px; }
          .main-nav { order: 3; width: 100%; justify-content: space-between; padding: 8px 0 2px; font-size: 10px; }
          .bag-link { padding: 8px 10px; }
          .hero { min-height: 520px; padding: 55px 7%; background-position: 58% center; }
          .hero h1 { font-size: 53px; }
          .hero-side-note { display: none; }
          .intro-strip { grid-template-columns: 1fr; gap: 14px; padding: 42px 7%; }
          .intro-description { grid-column: auto; }
          .section, .shop-section, .art-section { padding: 58px 5%; }
          .section-heading { align-items: flex-start; flex-direction: column; gap: 10px; }
          .category-grid, .art-grid { grid-template-columns: 1fr; }
          .category-card { height: 330px; }
          .product-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 11px; }
          .product-image-wrap { height: 220px; }
          .quick-add { opacity: 1; transform: none; padding: 10px 5px; font-size: 8px; }
          .story-copy { padding: 55px 7%; }
          .story-image { padding: 18px; min-height: 240px; }
          .footer-top, .footer-bottom { align-items: flex-start; flex-direction: column; }
          .footer-links { gap: 14px; }
        }
      `}</style>
    </main>
  );
}
