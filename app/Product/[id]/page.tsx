
"use client";

import { useParams } from "next/navigation";

export default function ProductPage() {
  const params = useParams();
  const productId = params.id;

  return (
    <main className="product-page">
      <a href="/" className="back-link">← Back to Aston Fashions</a>

      <div className="product-layout">
        <div className="product-image">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900"
            alt="Fashion collection"
          />
        </div>

        <div className="product-info">
          <p className="eyebrow">ASTON FASHIONS COLLECTION</p>
          <h1>Elegant Fashion Collection</h1>
          <p className="price">UGX 85,000</p>

          <p className="description">
            Discover a stylish addition to your wardrobe.
            Carefully selected for comfort, confidence and everyday elegance.
          </p>

          <p className="label">Product reference: {productId}</p>

          <div className="options">
            <label htmlFor="size">Choose size</label>
            <select id="size">
              <option value="">Select a size</option>
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
              <option>Extra Large</option>
            </select>
          </div>

          <button type="button" className="cart-button">
            Add to Shopping Cart
          </button>

          <p className="note">
            Product demonstration only. Shopping cart and payment
            features will be connected in a later step.
          </p>
        </div>
      </div>

      <style jsx>{`
        .product-page {
          min-height: 100vh;
          background: #faf8f4;
          padding: 40px 7%;
          color: #222;
          font-family: Arial, sans-serif;
        }

        .back-link {
          display: inline-block;
          margin-bottom: 35px;
          color: #555;
          text-decoration: none;
        }

        .product-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 55px;
          max-width: 1100px;
          margin: auto;
          align-items: center;
        }

        .product-image img {
          width: 100%;
          height: 570px;
          object-fit: cover;
        }

        .eyebrow {
          color: #a77a48;
          letter-spacing: 2px;
          font-size: 11px;
          font-weight: bold;
        }

        h1 {
          font-family: Georgia, serif;
          font-size: 42px;
          line-height: 1.2;
        }

        .price {
          font-size: 25px;
          font-weight: bold;
        }

        .description {
          color: #777;
          line-height: 1.8;
        }

        .label {
          margin-top: 25px;
          color: #777;
          font-size: 13px;
        }

        .options {
          display: grid;
          gap: 10px;
          margin-top: 25px;
        }

        select {
          padding: 14px;
          border: 1px solid #ccc;
          background: white;
          font-size: 14px;
        }

        .cart-button {
          width: 100%;
          padding: 17px;
          margin-top: 25px;
          background: #222;
          color: white;
          border: none;
          cursor: pointer;
          font-size: 14px;
        }

        .note {
          color: #888;
          font-size: 12px;
          line-height: 1.6;
          margin-top: 20px;
        }

        @media (max-width: 700px) {
          .product-layout {
            grid-template-columns: 1fr;
          }

          .product-image img {
            height: 380px;
          }

          h1 {
            font-size: 32px;
          }
        }
      `}</style>
    </main>
  );
}
