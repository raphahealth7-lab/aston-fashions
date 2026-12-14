
"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

const CART_KEY = "aston-demo-cart";

const products = [
  { id: 1, name: "Aston Men's Signature Look", category: "Men's Fashion", price: 85000, image: "/brand/2.JPG" },
  { id: 2, name: "Dalton Classic Look", category: "Men's Fashion", price: 120000, image: "/brand/3.JPG" },
  { id: 3, name: "Women's Creative Collection", category: "Women's Fashion", price: 95000, image: "/brand/4.JPG" },
  { id: 4, name: "Aston Women's Style", category: "Women's Fashion", price: 110000, image: "/brand/8.JPG" },
  { id: 5, name: "Children's Everyday Style", category: "Children's Fashion", price: 65000, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500" },
  { id: 6, name: "Classic Sneakers", category: "Shoes", price: 120000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { id: 7, name: "Fashion Accessories", category: "Accessories", price: 45000, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500" },
  { id: 8, name: "Aston Modest Style", category: "Modest Wear", price: 90000, image: "/brand/8.JPG" },
  { id: 9, name: "Couples Fashion Inspiration", category: "Couples & Family", price: 150000, image: "/brand/1.JPG" },
  { id: 10, name: "Aston Lifestyle Collection", category: "Lifestyle & Community", price: 85000, image: "/brand/58.JPG" },
];

const money = (amount: number) =>
  `UGX ${amount.toLocaleString("en-UG")}`;

export default function ProductPage() {
  const params = useParams();
  const productId = Array.isArray(params.id) ? params.id[0] : params.id;

  const [notice, setNotice] = useState("");

  const product = products.find(
    (item) => item.id === Number(productId)
  );

  function addToCart() {
    if (!product) return;

    try {
      const savedCart = localStorage.getItem(CART_KEY);
      const cart: number[] = savedCart ? JSON.parse(savedCart) : [];

      if (!Array.isArray(cart)) {
        throw new Error("Invalid shopping bag");
      }

      cart.push(product.id);
      localStorage.setItem(CART_KEY, JSON.stringify(cart));

      setNotice("Product successfully added to your shopping bag!");
    } catch {
      setNotice("Unable to update your shopping bag. Please try again.");
    }
  }

  if (!product) {
    return (
      <main className="not-found">
        <h1>Product Not Found</h1>
        <p>Sorry, this product could not be found.</p>
        <Link href="/">Return to Aston Fashions</Link>
        <style jsx>{`
          .not-found {
            min-height: 100vh;
            background: #101010;
            color: white;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            gap: 15px;
          }
          h1 { color: #d4b36c; font-family: Georgia, serif; }
          a { color: #d4b36c; }
        `}</style>
      </main>
    );
  }

  return (
    <main className="product-page">
      <header className="header">
        <Link href="/" className="brand">
          ASTON <span>FASHIONS</span>
          <small>FASHION BEYOND BORDERS</small>
        </Link>

        <Link href="/checkout" className="bag-link">
          SHOPPING BAG →
        </Link>
      </header>

      <Link href="/" className="back-link">
        ← Continue shopping
      </Link>

      <section className="product-layout">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info">
          <p className="eyebrow">{product.category.toUpperCase()}</p>

          <h1>{product.name}</h1>

          <p className="price">{money(product.price)}</p>

          <div className="gold-line" />

          <p className="description">
            Discover a stylish addition to your wardrobe with Aston
            Fashions. Explore quality, confidence and distinctive style
            with our carefully selected collection.
          </p>

          <p className="reference">
            Product reference: ASTON-{String(product.id).padStart(3, "0")}
          </p>

          <button
            type="button"
            className="cart-button"
            onClick={addToCart}
          >
            ADD TO SHOPPING BAG <span>→</span>
          </button>

          {notice && (
            <p className="notice" role="status">{notice}</p>
          )}

          <div className="product-points">
            <p>✦ Aston Fashions Collection</p>
            <p>✦ Fashion Beyond Borders</p>
            <p>✦ Proudly starting in Uganda</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>ASTON FASHIONS</span>
        <span>FASHION BEYOND BORDERS</span>
        <span>© 2026</span>
      </footer>

      <style jsx>{`
        .product-page {
          min-height: 100vh;
          background: #101010;
          color: #f8f5ed;
          padding: 0 6%;
          font-family: Arial, sans-serif;
        }

        .header {
          min-height: 100px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #39342b;
        }

        .brand {
          color: #d4b36c;
          text-decoration: none;
          font-size: 23px;
          font-weight: 900;
          letter-spacing: 3px;
          display: flex;
          flex-direction: column;
        }

        .brand span {
          color: white;
          font-weight: 400;
        }

        .brand small {
          font-size: 8px;
          letter-spacing: 3px;
          margin-top: 7px;
          color: #a28b5d;
        }

        .bag-link {
          color: #d4b36c;
          text-decoration: none;
          font-size: 12px;
          letter-spacing: 1px;
        }

        .back-link {
          display: inline-block;
          margin: 35px 0;
          color: #c6bda9;
          text-decoration: none;
          font-size: 13px;
        }

        .product-layout {
          max-width: 1150px;
          margin: 0 auto 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 65px;
          align-items: center;
        }

        .product-image {
          background: #1a1a1a;
          border: 1px solid #51452f;
          padding: 12px;
        }

        .product-image img {
          width: 100%;
          height: 570px;
          object-fit: cover;
          display: block;
        }

        .eyebrow {
          color: #d4b36c;
          letter-spacing: 3px;
          font-size: 11px;
          font-weight: bold;
        }

        h1 {
          font-family: Georgia, serif;
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.2;
          font-weight: 400;
          margin: 20px 0;
        }

        .price {
          color: #d4b36c;
          font-size: 26px;
          font-weight: bold;
        }

        .gold-line {
          width: 65px;
          height: 2px;
          background: #d4b36c;
          margin: 25px 0;
        }

        .description {
          color: #aaa49a;
          line-height: 1.9;
          font-size: 14px;
        }

        .reference {
          margin-top: 30px;
          color: #a28b5d;
          font-size: 12px;
          letter-spacing: 1px;
        }

        .cart-button {
          width: 100%;
          padding: 19px;
          margin-top: 25px;
          background: #c3a365;
          color: #111;
          border: none;
          cursor: pointer;
          font-weight: 900;
          letter-spacing: 2px;
          display: flex;
          justify-content: space-between;
        }

        .cart-button:hover {
          background: #e0c58e;
        }

        .notice {
          color: #d4b36c;
          font-size: 13px;
          line-height: 1.6;
          margin-top: 17px;
        }

        .product-points {
          border-top: 1px solid #39342b;
          margin-top: 30px;
          padding-top: 15px;
          color: #aaa49a;
          font-size: 12px;
          line-height: 1.8;
        }

        .footer {
          border-top: 1px solid #39342b;
          padding: 27px 0;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          color: #a28b5d;
          font-size: 9px;
          letter-spacing: 2px;
        }

        @media (max-width: 700px) {
          .product-layout {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .product-image img {
            height: 420px;
          }

          .footer {
            flex-wrap: wrap;
            justify-content: center;
            text-align: center;
          }

          .brand {
            font-size: 18px;
          }
        }
      `}</style>
    </main>
  );
}
