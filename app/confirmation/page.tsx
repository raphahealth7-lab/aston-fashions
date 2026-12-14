
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function ConfirmationPage() {
  const [reference, setReference] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const now = new Date();

    const uniquePart = Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();

    setReference(`ASTON-DEMO-${uniquePart}`);
    setDate(
      now.toLocaleString("en-UG", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    );
  }, []);

  return (
    <main className="confirmation-page">
      <header className="header">
        <Link href="/" className="brand">
          ASTON <span>FASHIONS</span>
          <small>FASHION BEYOND BORDERS</small>
        </Link>

        <Link href="/" className="back-link">
          Continue shopping →
        </Link>
      </header>

      <section className="confirmation-container">
        <div className="confirmation-card">
          <div className="success-icon">✓</div>

          <div className="eyebrow">
            ASTON FASHIONS WORLDWIDE
          </div>

          <h1>
            Thank You for Choosing <span>Aston.</span>
          </h1>

          <p className="message">
            You have successfully completed the Aston Fashions
            checkout demonstration. Thank you for exploring
            our shopping experience.
          </p>

          <div className="reference-box">
            <span>DEMONSTRATION REFERENCE</span>

            <strong>
              {reference || "GENERATING..."}
            </strong>

            <small>
              Sample reference only — not a real order number.
            </small>

            {date && <small>Demo date: {date}</small>}
          </div>

          <div className="details">
            <h2>Your Future Shopping Journey</h2>

            <div className="detail-row">
              <span className="number">01</span>
              <div>
                <strong>Order review</strong>
                <p>
                  Your selected products would be reviewed
                  and prepared for confirmation.
                </p>
              </div>
            </div>

            <div className="detail-row">
              <span className="number">02</span>
              <div>
                <strong>Delivery arrangements</strong>
                <p>
                  Your delivery location, estimated delivery
                  period and applicable charges would be confirmed.
                </p>
              </div>
            </div>

            <div className="detail-row">
              <span className="number">03</span>
              <div>
                <strong>Payment arrangements</strong>
                <p>
                  Your preferred payment method would be
                  confirmed through the appropriate payment provider.
                </p>
              </div>
            </div>

            <div className="detail-row">
              <span className="number">04</span>
              <div>
                <strong>Order fulfilment</strong>
                <p>
                  Once a real order is confirmed, the Aston
                  Fashions team would prepare it for delivery.
                </p>
              </div>
            </div>
          </div>

          <div className="notice">
            <strong>
              DEMONSTRATION ONLY — NO REAL ORDER
            </strong>

            <p>
              This page is a preview of the future Aston Fashions
              confirmation experience. No real order has been
              created, no payment has been processed, and no
              customer information has been submitted or saved.
            </p>
          </div>

          <Link href="/" className="shop-button">
            RETURN TO ASTON FASHIONS <span>→</span>
          </Link>

          <p className="bottom-note">
            Thank you for being part of the Aston Fashions journey.
          </p>
        </div>
      </section>

      <footer className="footer">
        <span>ASTON FASHIONS</span>
        <span>FASHION BEYOND BORDERS</span>
        <span>© 2026</span>
      </footer>

      <style jsx>{`
        .confirmation-page {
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

        .back-link:hover {
          color: white;
        }

        .confirmation-container {
          max-width: 760px;
          margin: 65px auto;
        }

        .confirmation-card {
          background: #1a1a1a;
          border: 1px solid #51452f;
          border-radius: 10px;
          padding: 45px;
          text-align: center;
          box-shadow: 0 15px 55px rgba(0, 0, 0, 0.25);
        }

        .success-icon {
          width: 65px;
          height: 65px;
          border: 1px solid #d4b36c;
          color: #d4b36c;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          margin: 0 auto 28px;
        }

        .eyebrow {
          color: #d4b36c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 4px;
        }

        h1 {
          font-family: Georgia, serif;
          font-size: clamp(32px, 5vw, 48px);
          font-weight: 400;
          line-height: 1.2;
          margin: 18px 0;
        }

        h1 span {
          color: #d4b36c;
          font-style: italic;
        }

        .message {
          color: #aaa49a;
          font-size: 14px;
          line-height: 1.8;
          max-width: 500px;
          margin: 0 auto 30px;
        }

        .reference-box {
          background: #111;
          border: 1px solid #51452f;
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin: 30px 0;
          overflow-wrap: anywhere;
        }

        .reference-box span {
          color: #b89a60;
          font-size: 9px;
          letter-spacing: 3px;
        }

        .reference-box strong {
          color: #d4b36c;
          font-size: 20px;
          letter-spacing: 2px;
        }

        .reference-box small {
          color: #918b81;
          font-size: 10px;
        }

        .details {
          text-align: left;
          border-top: 1px solid #39342b;
          padding-top: 28px;
          margin-top: 30px;
        }

        .details h2 {
          font-family: Georgia, serif;
          font-weight: 400;
          font-size: 23px;
          margin-bottom: 25px;
        }

        .detail-row {
          display: flex;
          gap: 17px;
          margin: 24px 0;
        }

        .number {
          color: #d4b36c;
          font-size: 13px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .detail-row strong {
          color: white;
          font-size: 13px;
        }

        .detail-row p {
          color: #aaa49a;
          font-size: 12px;
          line-height: 1.7;
          margin: 7px 0 0;
        }

        .notice {
          text-align: left;
          background: #242117;
          border: 1px solid #55472d;
          padding: 18px;
          margin-top: 30px;
        }

        .notice strong {
          color: #d4b36c;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .notice p {
          color: #c6bda9;
          font-size: 11px;
          line-height: 1.8;
          margin-bottom: 0;
        }

        .shop-button {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 18px;
          background: #c3a365;
          color: #111;
          text-decoration: none;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 2px;
          margin-top: 30px;
          transition: background 0.2s ease;
        }

        .shop-button:hover {
          background: #e0c58e;
        }

        .bottom-note {
          color: #918b81;
          font-family: Georgia, serif;
          font-size: 13px;
          font-style: italic;
          margin: 25px 0 0;
        }

        .footer {
          max-width: 1180px;
          margin: 70px auto 0;
          padding: 27px 0;
          border-top: 1px solid #34302a;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          color: #a28b5d;
          font-size: 9px;
          letter-spacing: 2px;
        }

        @media (max-width: 600px) {
          .confirmation-page {
            padding: 0 4%;
          }

          .header {
            min-height: 85px;
          }

          .confirmation-card {
            padding: 25px 18px;
          }

          .confirmation-container {
            margin: 35px auto;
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

          .eyebrow {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .reference-box strong {
            font-size: 16px;
          }

          .details h2 {
            font-size: 21px;
          }

          .shop-button {
            font-size: 9px;
            letter-spacing: 1px;
          }

          .footer {
            flex-wrap: wrap;
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>
    </main>
  );
}
