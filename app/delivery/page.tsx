"use client";
import Link from "next/link";

export default function DeliveryPage() {
  return (
    <main className="delivery-page">
      <header className="header">
        <Link href="/" className="brand">
          ASTON <span>FASHIONS</span>
          <small>FASHION BEYOND BORDERS</small>
        </Link>

        <Link href="/" className="back-link">
          ← Back to Shopping
        </Link>
      </header>

      <section className="hero">
        <span className="eyebrow">ASTON FASHIONS WORLDWIDE</span>
        <h1>Delivery, <span>Returns</span> & Refunds</h1>
        <p>
          Clear information about how Aston Fashions plans to
          serve customers in Uganda and around the world.
        </p>
      </section>

      <section className="content">
        <article className="info-card">
          <div className="icon">01</div>
          <h2>Delivery Within Uganda</h2>
          <p>
            Aston Fashions plans to serve customers across Uganda,
            with delivery arrangements based on the customer's
            location and the availability of delivery services.
          </p>
          <ul>
            <li>Delivery arrangements will be confirmed before an order is accepted.</li>
            <li>Delivery charges will depend on the destination.</li>
            <li>Customers will receive delivery information once the service is operational.</li>
          </ul>
        </article>

        <article className="info-card">
          <div className="icon">02</div>
          <h2>International Delivery</h2>
          <p>
            Our vision is to make Aston Fashions accessible beyond
            Uganda. International delivery will depend on the
            destination country and available shipping partners.
          </p>
          <ul>
            <li>International destinations will be confirmed individually.</li>
            <li>Shipping costs will depend on destination and package details.</li>
            <li>Customs duties and import taxes may apply depending on the country.</li>
          </ul>
        </article>

        <article className="info-card">
          <div className="icon">03</div>
          <h2>Returns & Exchanges</h2>
          <p>
            Customer satisfaction is important to Aston Fashions.
            Our formal returns and exchange service will be
            established before live orders begin.
          </p>
          <ul>
            <li>Return eligibility and time limits will be published before launch.</li>
            <li>Items must meet the applicable return conditions.</li>
            <li>Exchange availability will depend on product and stock availability.</li>
          </ul>
        </article>

        <article className="info-card">
          <div className="icon">04</div>
          <h2>Refund Information</h2>
          <p>
            Refund procedures will be communicated clearly when
            the official ordering and payment systems become available.
          </p>
          <ul>
            <li>Refund eligibility will follow the published policy.</li>
            <li>Approved refunds will use an agreed payment method.</li>
            <li>Processing periods will be communicated to customers.</li>
          </ul>
        </article>

        <article className="info-card">
          <div className="icon">05</div>
          <h2>Delivery Updates</h2>
          <p>
            Once live order management is introduced, customers
            will be able to receive updates about order progress
            and delivery arrangements.
          </p>
          <ul>
            <li>Order confirmation.</li>
            <li>Preparation and dispatch updates.</li>
            <li>Delivery communication.</li>
          </ul>
        </article>

        <div className="notice">
          <strong>IMPORTANT — PRE-LAUNCH INFORMATION</strong>
          <p>
            Aston Fashions is currently developing its online
            shopping and delivery operations. This page describes
            planned services, not currently available delivery,
            returns or refund guarantees. Final policies, charges,
            destinations and delivery periods will be published
            before live transactions begin.
          </p>
        </div>

        <div className="contact-card">
          <span className="eyebrow">NEED MORE INFORMATION?</span>
          <h2>We're Building Something Special.</h2>
          <p>
            Visit Aston Fashions to explore our collections
            and discover the brand.
          </p>
          <Link href="/" className="shop-button">
            EXPLORE ASTON FASHIONS →
          </Link>
        </div>
      </section>

      <footer className="footer">
        <span>ASTON FASHIONS</span>
        <span>FASHION BEYOND BORDERS</span>
        <span>© 2026</span>
      </footer>

      <style jsx>{`
        .delivery-page {
          min-height: 100vh;
          background: #101010;
          color: #f8f5ed;
          padding: 0 5%;
          font-family: Arial, Helvetica, sans-serif;
        }

        .header {
          min-height: 100px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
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

        .hero {
          text-align: center;
          max-width: 800px;
          margin: 85px auto 65px;
        }

        .eyebrow {
          color: #d4b36c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 4px;
        }

        .hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(34px, 6vw, 57px);
          font-weight: 400;
          line-height: 1.2;
          margin: 20px 0;
        }

        .hero h1 span {
          color: #d4b36c;
          font-style: italic;
        }

        .hero p {
          color: #aaa49a;
          font-size: 14px;
          line-height: 1.9;
        }

        .content {
          max-width: 1000px;
          margin: 0 auto 80px;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .info-card {
          background: #1a1a1a;
          border: 1px solid #3e372a;
          border-radius: 8px;
          padding: 30px;
        }

        .icon {
          width: 38px;
          height: 38px;
          border: 1px solid #b89a60;
          color: #d4b36c;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 800;
          margin-bottom: 22px;
        }

        .info-card h2,
        .contact-card h2 {
          font-family: Georgia, serif;
          font-size: 24px;
          font-weight: 400;
          margin: 0 0 15px;
        }

        .info-card p,
        .info-card li {
          color: #aaa49a;
          font-size: 12px;
          line-height: 1.9;
        }

        .info-card ul {
          padding-left: 18px;
          margin-top: 18px;
        }

        .info-card li {
          padding-left: 4px;
          margin: 8px 0;
        }

        .info-card li::marker {
          color: #d4b36c;
        }

        .notice {
          grid-column: 1 / -1;
          background: #242117;
          border: 1px solid #55472d;
          padding: 24px;
        }

        .notice strong {
          color: #d4b36c;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .notice p {
          color: #c6bda9;
          font-size: 12px;
          line-height: 1.9;
          margin-bottom: 0;
        }

        .contact-card {
          grid-column: 1 / -1;
          text-align: center;
          padding: 45px 20px;
          border: 1px solid #51452f;
          background: #191919;
        }

        .contact-card h2 {
          font-size: 30px;
          margin-top: 18px;
        }

        .contact-card p {
          color: #aaa49a;
          font-size: 13px;
          line-height: 1.8;
        }

        .shop-button {
          display: inline-block;
          padding: 17px 25px;
          margin-top: 20px;
          background: #c3a365;
          color: #111;
          text-decoration: none;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .shop-button:hover {
          background: #e0c58e;
        }

        .footer {
          max-width: 1180px;
          margin: 0 auto;
          padding: 27px 0;
          border-top: 1px solid #34302a;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
          color: #a28b5d;
          font-size: 9px;
          letter-spacing: 2px;
        }

        @media (max-width: 700px) {
          .delivery-page {
            padding: 0 4%;
          }

          .header {
            min-height: 85px;
          }

          .brand {
            font-size: 18px;
          }

          .brand small {
            font-size: 7px;
            letter-spacing: 2px;
          }

          .back-link {
            font-size: 11px;
          }

          .hero {
            margin: 55px auto 40px;
          }

          .content {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .info-card {
            padding: 24px 20px;
          }

          .notice,
          .contact-card {
            grid-column: auto;
          }

          .footer {
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>
    </main>
  );
}
