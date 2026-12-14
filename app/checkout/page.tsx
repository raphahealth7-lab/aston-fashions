
"use client";

import { useEffect, useMemo, useState } from "react";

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

export default function CheckoutPreview() {
  const [cartIds, setCartIds] = useState<number[]>([]);
  const [cartLoaded, setCartLoaded] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("Uganda");
  const [city, setCity] = useState("");
  const [payment, setPayment] = useState("Mobile Money");
  const [address, setAddress] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCartIds(
            parsed.filter(
              (id): id is number =>
                Number.isInteger(id) &&
                products.some((product) => product.id === id)
            )
          );
        }
      }
    } catch {
      setCartIds([]);
    } finally {
      setCartLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (cartLoaded) {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cartIds));
    }
  }, [cartIds, cartLoaded]);

  const orderItems = useMemo(() => {
    return products
      .map((product) => ({
        ...product,
        quantity: cartIds.filter((id) => id === product.id).length,
      }))
      .filter((product) => product.quantity > 0);
  }, [cartIds]);

  const total = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function removeOne(id: number) {
    const index = cartIds.indexOf(id);
    if (index !== -1) {
      setCartIds((current) => {
        const next = [...current];
        next.splice(index, 1);
        return next;
      });
    }
  }

  function clearCart() {
    setCartIds([]);
  }

 
function previewCheckout() {
  if (orderItems.length === 0) {
    alert("Your shopping bag is empty. Please add a product first.");
    return;
  }

  if (
    !fullName.trim() ||
    !phone.trim() ||
    !country ||
    !city.trim() ||
    !address.trim()
  ) {
    alert("Please complete your name, phone number and delivery details.");
    return;
  }

  window.location.href = "/confirmation";
}


  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <a className="brand" href="/">
          ASTON <span>FASHIONS</span>
          <small>FASHION BEYOND BORDERS</small>
        </a>
        <a className="back-link" href="/">← Continue shopping</a>
      </header>

      <div className="checkout-container">
        <div className="eyebrow">ASTON FASHIONS WORLDWIDE</div>
        <h1>Complete Your <span>Look.</span></h1>
        <p className="intro">
          Excellence in fashion. A seamless shopping experience.
          Review your selection and delivery details below.
        </p>

        <div className="checkout-grid">
          <section className="panel">
            <div className="section-heading">
              <div>
                <div className="section-number">01 / COLLECTION</div>
                <h2>Your Shopping Bag</h2>
              </div>
              <span className="gold-label">{cartIds.length} ITEMS</span>
            </div>

            {!cartLoaded ? (
              <p>Loading your shopping bag...</p>
            ) : orderItems.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-icon">✦</div>
                <h3>Your bag is waiting.</h3>
                <p>Discover something exceptional from Aston Fashions.</p>
                <a href="/">Explore the collection</a>
              </div>
            ) : (
              <>
                <div className="items">
                  {orderItems.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div className="item-info">
                        <span className="item-category">{item.category}</span>
                        <h3>{item.name}</h3>
                        <strong className="item-price">{money(item.price)}</strong>

                        <div className="quantity">
                          <button
                            type="button"
                            onClick={() => removeOne(item.id)}
                            aria-label={`Remove one ${item.name}`}
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setCartIds((current) => [...current, item.id])
                            }
                            aria-label={`Add one ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <button className="clear-button" onClick={clearCart}>
                  Remove all items
                </button>
              </>
            )}
          </section>

          <section className="panel details-panel">
            <div className="section-heading">
              <div>
                <div className="section-number">02 / CUSTOMER</div>
                <h2>Your Details</h2>
              </div>
              <span className="gold-star">✦</span>
            </div>

            <label>
              FULL NAME *
              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Enter recipient's full name"
                autoComplete="name"
              />
            </label>

            <label>
              PHONE NUMBER *
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+256 700 000 000"
                autoComplete="tel"
              />
            </label>

            <label>
              EMAIL ADDRESS
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                autoComplete="email"
              />
            </label>

            <div className="section-divider">
              <div className="section-number">03 / DELIVERY</div>
              <h2>Where Should We Deliver?</h2>
            </div>

            <label>
              DESTINATION COUNTRY *
              <select
                value={country}
                onChange={(event) => setCountry(event.target.value)}
              >
                <option>Uganda</option>
                <option>Kenya</option>
                <option>Tanzania</option>
                <option>Rwanda</option>
                <option>South Sudan</option>
                <option>United Kingdom</option>
                <option>United States</option>
                <option>United Arab Emirates</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              CITY / DISTRICT *
              <input
                type="text"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="Enter city, town or district"
              />
            </label>

            <label>
              FULL DELIVERY ADDRESS *
              <textarea
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="Street, building, area and other delivery directions..."
                rows={4}
              />
            </label>

            <div className="section-divider">
              <div className="section-number">04 / PAYMENT</div>
              <h2>Payment Preference</h2>
            </div>

            <label>
              SELECT PAYMENT METHOD
              <select
                value={payment}
                onChange={(event) => setPayment(event.target.value)}
              >
                <option>Mobile Money</option>
                <option>Cash on delivery</option>
                <option>Visa / Mastercard</option>
                <option>Bank transfer</option>
              </select>
            </label>

            <div className="payment-notice">
              <span>✦</span>
              <p>
                Your selected payment method is a preference only.
                Payment processing will be connected in a future upgrade.
              </p>
            </div>

            <div className="summary">
              <div className="section-number">05 / YOUR ORDER</div>
              <h2>Order Summary</h2>

              <div className="summary-line">
                <span>Selected items</span>
                <strong>{cartIds.length}</strong>
              </div>

              <div className="summary-line">
                <span>Delivery destination</span>
                <strong>{country}</strong>
              </div>

              <div className="summary-line">
                <span>Delivery fee</span>
                <strong>To be confirmed</strong>
              </div>

              <div className="summary-line total">
                <span>Product subtotal</span>
                <strong>{money(total)}</strong>
              </div>

              <p className="small-note">
                The final delivery fee and order total will be confirmed
                before any real order is placed.
              </p>
            </div>

            <button
              className="preview-button"
              type="button"
              onClick={previewCheckout}
            >
              PREVIEW CHECKOUT <span>→</span>
            </button>

            <p className="secure-note">
              ✦ ASTON FASHIONS · FASHION BEYOND BORDERS
            </p>
            <p className="small-note">
              Demonstration checkout. No customer details are submitted
              to a server, and no real order or payment is processed.
            </p>
          </section>
        </div>
      </div>

      <footer className="checkout-footer">
        <span>ASTON FASHIONS</span>
        <span>FASHION BEYOND BORDERS</span>
        <span>© 2026</span>
      </footer>

      <style jsx>{`
        .checkout-page {
          min-height: 100vh;
          background: #101010;
          color: #f8f5ed;
          padding: 0 5%;
          font-family: Arial, Helvetica, sans-serif;
        }

        .checkout-header {
          min-height: 100px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #34302a;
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
          color: #a28b5d;
          font-size: 8px;
          letter-spacing: 3px;
          margin-top: 7px;
        }

        .back-link {
          color: #d4b36c;
          text-decoration: none;
          font-size: 13px;
        }

        .checkout-container {
          max-width: 1180px;
          margin: 65px auto;
        }

        .eyebrow {
          color: #d4b36c;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 4px;
        }

        h1 {
          font-family: Georgia, serif;
          font-size: clamp(38px, 6vw, 65px);
          font-weight: 400;
          margin: 15px 0;
          letter-spacing: -2px;
        }

        h1 span {
          color: #d4b36c;
          font-style: italic;
        }

        .intro {
          color: #aaa49a;
          font-size: 14px;
          line-height: 1.8;
          max-width: 550px;
          margin-bottom: 45px;
        }

        .checkout-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 25px;
          align-items: start;
        }

        .panel {
          background: #1a1a1a;
          border: 1px solid #38332a;
          border-radius: 10px;
          padding: 30px;
        }

        .section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 23px;
          border-bottom: 1px solid #39342b;
          margin-bottom: 15px;
        }

        .section-number {
          color: #b89a60;
          font-size: 9px;
          letter-spacing: 3px;
          font-weight: 800;
          margin-bottom: 9px;
        }

        .panel h2 {
          font-family: Georgia, serif;
          font-size: 24px;
          font-weight: 400;
          margin: 0;
        }

        .gold-label {
          color: #d4b36c;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .gold-star {
          color: #d4b36c;
          font-size: 25px;
        }

        label {
          display: block;
          color: #d4b36c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin: 24px 0;
        }

        input,
        select,
        textarea {
          display: block;
          width: 100%;
          margin-top: 11px;
          padding: 15px;
          border: 1px solid #484238;
          border-radius: 5px;
          background: #111;
          color: #f8f5ed;
          font: inherit;
          font-size: 13px;
          box-sizing: border-box;
          outline: none;
        }

        input:focus,
        select:focus,
        textarea:focus {
          border-color: #d4b36c;
        }

        textarea {
          resize: vertical;
        }

        input::placeholder,
        textarea::placeholder {
          color: #777;
        }

        .section-divider {
          margin-top: 35px;
          padding-top: 25px;
          border-top: 1px solid #39342b;
        }

        .section-divider h2 {
          margin-top: 5px;
        }

        .cart-item {
          display: flex;
          gap: 19px;
          padding: 21px 0;
          border-bottom: 1px solid #39342b;
        }

        .cart-item img {
          width: 112px;
          height: 135px;
          object-fit: cover;
          border-radius: 5px;
          background: #292929;
        }

        .item-info {
          flex: 1;
          min-width: 0;
        }

        .item-category {
          color: #b89a60;
          font-size: 9px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .item-info h3 {
          color: #fff;
          font-family: Georgia, serif;
          font-size: 17px;
          font-weight: 400;
          line-height: 1.4;
          margin: 9px 0;
        }

        .item-price {
          color: #d4b36c;
          font-size: 14px;
        }

        .quantity {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 14px;
        }

        .quantity button {
          width: 33px;
          height: 33px;
          border: 1px solid #b89a60;
          background: #b89a60;
          color: #111;
          border-radius: 4px;
          cursor: pointer;
          font-size: 20px;
          font-weight: bold;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .quantity button:hover {
          background: #e0c58e;
        }

        .quantity span {
          color: white;
          font-size: 13px;
          font-weight: 700;
        }

        .clear-button {
          margin-top: 23px;
          border: 0;
          background: transparent;
          color: #d4b36c;
          cursor: pointer;
          font-size: 12px;
          text-decoration: underline;
        }

        .empty-cart {
          padding: 45px 10px;
          text-align: center;
        }

        .empty-icon {
          color: #d4b36c;
          font-size: 38px;
        }

        .empty-cart h3 {
          font-family: Georgia, serif;
          font-size: 23px;
          font-weight: 400;
        }

        .empty-cart p {
          color: #aaa49a;
          font-size: 13px;
        }

        .empty-cart a {
          display: inline-block;
          margin-top: 15px;
          color: #d4b36c;
        }

        .payment-notice {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 15px;
          background: #242117;
          border: 1px solid #55472d;
          border-radius: 5px;
        }

        .payment-notice span {
          color: #d4b36c;
        }

        .payment-notice p {
          margin: 0;
          color: #c6bda9;
          font-size: 11px;
          line-height: 1.7;
        }

        .summary {
          margin-top: 35px;
          padding-top: 24px;
          border-top: 1px solid #39342b;
        }

        .summary h2 {
          margin-bottom: 20px;
        }

        .summary-line {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin: 17px 0;
          color: #bcb6ab;
          font-size: 12px;
        }

        .summary-line strong {
          color: #f8f5ed;
          text-align: right;
          font-size: 12px;
        }

        .summary-line.total {
          font-size: 15px;
          padding-top: 19px;
          border-top: 1px solid #39342b;
        }

        .summary-line.total span {
          color: #d4b36c;
          font-size: 14px;
        }

        .summary-line.total strong {
          color: #d4b36c;
          font-size: 19px;
        }

        .small-note {
          color: #918b81;
          font-size: 10px;
          line-height: 1.7;
        }

        .preview-button {
          width: 100%;
          padding: 18px;
          border: 0;
          border-radius: 4px;
          background: #c3a365;
          color: #111;
          font-weight: 900;
          font-size: 11px;
          letter-spacing: 2px;
          cursor: pointer;
          margin-top: 23px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .preview-button:hover {
          background: #e0c58e;
        }

        .preview-button span {
          font-size: 18px;
        }

        .secure-note {
          color: #d4b36c;
          text-align: center;
          font-size: 9px;
          letter-spacing: 2px;
          margin-top: 22px;
        }

        .checkout-footer {
          max-width: 1180px;
          margin: 80px auto 0;
          padding: 27px 0;
          border-top: 1px solid #34302a;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          color: #a28b5d;
          font-size: 9px;
          letter-spacing: 2px;
        }

        @media (max-width: 760px) {
          .checkout-grid {
            grid-template-columns: 1fr;
          }

          .checkout-container {
            margin: 40px auto;
          }

          .panel {
            padding: 21px;
          }

          .checkout-page {
            padding: 0 4%;
          }

          .checkout-header {
            min-height: 85px;
          }

          .brand {
            font-size: 18px;
          }

          .back-link {
            font-size: 11px;
          }

          .cart-item img {
            width: 88px;
            height: 112px;
          }

          .item-info h3 {
            font-size: 15px;
          }

          .checkout-footer {
            flex-wrap: wrap;
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>
    </main>
  );
}
