
"use client";

import { useState } from "react";
import Link from "next/link";

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

const CART_KEY = "aston-demo-cart";

const money = (amount: number) =>
  `UGX ${amount.toLocaleString("en-UG")}`;

export default function ProductClient({
  product,
}: {
  product: Product;
}) {
  const [notice, setNotice] = useState("");

  function addToCart() {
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

          <p className="description">{product.description}</p>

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
