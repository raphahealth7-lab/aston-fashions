
"use client";

import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="contact-page">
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
        <p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1>Let's Talk Fashion.</h1>
        <p>
          Questions, ideas or feedback? Get in touch with Aston Fashions.
          We look forward to hearing from you.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-card">
          <span className="number">01</span>
          <h2>Customer Support</h2>
          <p>
            Need help with products, shopping or general enquiries?
            Our customer support team is here to help.
          </p>
          <p className="detail">Email: Contact details coming soon</p>
        </div>

        <div className="contact-card">
          <span className="number">02</span>
          <h2>Business Enquiries</h2>
          <p>
            Interested in partnerships, collaborations or working with
            Aston Fashions? We welcome meaningful connections.
          </p>
          <p className="detail">Business contacts coming soon</p>
        </div>

        <div className="contact-card">
          <span className="number">03</span>
          <h2>Our Location</h2>
          <p>
            Proudly starting in Uganda, with a vision to serve customers
            across the world.
          </p>
          <p className="detail">Uganda · Serving a global vision</p>
        </div>
      </section>

      <section className="contact-note">
        <h2>Stay Connected With Aston.</h2>
        <p>
          Our communication channels are being prepared. Please check
          back soon for official contact details.
        </p>
        <Link href="/" className="shop-button">
          EXPLORE OUR COLLECTION
        </Link>
      </section>

      <footer>
        © {new Date().getFullYear()} ASTON FASHIONS. ALL RIGHTS RESERVED.
      </footer>

      <style jsx>{`
        .contact-page {
          min-height: 100vh;
          background: #090909;
          color: #f5f0e6;
          padding: 0 7%;
          font-family: Arial, sans-serif;
        }

        .header {
          min-height: 90px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #29241b;
        }

        .brand {
          color: #e0bd72;
          font-size: 22px;
          font-weight: 900;
          letter-spacing: 2px;
          text-decoration: none;
        }

        .brand span {
          color: #fff;
          font-weight: 400;
        }

        .brand small {
          display: block;
          color: #e0bd72;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-top: 7px;
        }

        .back-link {
          color: #e0bd72;
          text-decoration: none;
          font-size: 13px;
        }

        .hero {
          text-align: center;
          max-width: 750px;
          margin: 85px auto 65px;
        }

        .eyebrow {
          color: #d6ad5c;
          font-size: 11px;
          letter-spacing: 4px;
          font-weight: bold;
        }

        .hero h1 {
          font-size: clamp(38px, 6vw, 68px);
          margin: 20px 0;
          color: #e8c77e;
        }

        .hero > p:last-child {
          color: #b9b3a8;
          line-height: 1.9;
          font-size: 15px;
        }

        .contact-content {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          max-width: 1100px;
          margin: 0 auto 80px;
        }

        .contact-card {
          background: #141414;
          border: 1px solid #393022;
          border-radius: 12px;
          padding: 32px 25px;
          min-height: 250px;
        }

        .number {
          color: #d6ad5c;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .contact-card h2 {
          color: #f0d49a;
          font-size: 20px;
          margin: 22px 0 14px;
        }

        .contact-card p {
          color: #b9b3a8;
          font-size: 14px;
          line-height: 1.8;
        }

        .contact-card .detail {
          color: #e0bd72;
          font-size: 12px;
          margin-top: 22px;
        }

        .contact-note {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
          padding: 55px 25px;
          border-top: 1px solid #393022;
        }

        .contact-note h2 {
          color: #e8c77e;
          font-size: 30px;
        }

        .contact-note p {
          color: #b9b3a8;
          line-height: 1.8;
          margin: 18px 0 28px;
        }

        .shop-button {
          display: inline-block;
          background: #d6ad5c;
          color: #090909;
          padding: 15px 25px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1px;
          text-decoration: none;
        }

        footer {
          text-align: center;
          border-top: 1px solid #29241b;
          padding: 25px 0;
          color: #827968;
          font-size: 10px;
          letter-spacing: 1px;
        }

        @media (max-width: 750px) {
          .contact-page {
            padding: 0 5%;
          }

          .header {
            min-height: 80px;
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
            margin: 65px auto 45px;
          }

          .contact-content {
            grid-template-columns: 1fr;
          }

          .contact-card {
            min-height: auto;
          }
        }
      `}</style>
    </main>
  );
}
