
"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="about-page">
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
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO ASTON FASHIONS</span>

          <h1>
            Fashion Beyond <span>Borders.</span>
          </h1>

          <p>
            A fashion brand proudly starting in Uganda,
            with a vision to connect style, creativity and
            individuality with the world.
          </p>

          <Link href="/" className="gold-button">
            EXPLORE OUR COLLECTION →
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="/brand/aston-brand-vision.webp"
            alt="Aston Fashions brand vision"
          />
        </div>
      </section>

      <section className="story section">
        <div className="section-image">
          <img
            src="/brand/aston-collection-promo.webp"
            alt="Aston Fashions collection"
          />
        </div>

        <div className="section-text">
          <span className="eyebrow">OUR STORY</span>
          <h2>Built on Style. Driven by Vision.</h2>

          <p>
            Aston Fashions is a growing fashion brand inspired
            by the power of personal style, creativity and
            self-expression.
          </p>

          <p>
            Starting in Uganda, our ambition is to build a brand
            that brings together different fashion tastes,
            lifestyles and communities while reaching customers
            beyond our borders.
          </p>

          <p>
            We believe fashion is more than clothing. It is
            one of the ways people express their identity,
            confidence and creativity.
          </p>
        </div>
      </section>

      <section className="vision section">
        <div className="section-text">
          <span className="eyebrow">OUR VISION</span>
          <h2>From Uganda to the World.</h2>

          <p>
            Our vision is to grow Aston Fashions into an
            internationally recognised fashion brand,
            connecting customers with fashion and lifestyle
            experiences across different markets.
          </p>

          <p>
            We aim to combine local creativity with a
            worldwide outlook, while keeping our brand
            identity and values at the centre of everything.
          </p>
        </div>

        <div className="section-image">
          <img
            src="/brand/aston-collection-graphic.webp"
            alt="Aston Fashions creative collection"
          />
        </div>
      </section>

      <section className="values">
        <div className="values-heading">
          <span className="eyebrow">WHAT DEFINES US</span>
          <h2>The Aston <span>Identity.</span></h2>
          <p>
            The principles guiding the Aston Fashions journey.
          </p>
        </div>

        <div className="value-grid">
          <article className="value-card">
            <span>01</span>
            <h3>Individuality</h3>
            <p>
              Celebrating personal expression and different
              approaches to fashion.
            </p>
          </article>

          <article className="value-card">
            <span>02</span>
            <h3>Creativity</h3>
            <p>
              Embracing fresh ideas, creative inspiration
              and evolving fashion trends.
            </p>
          </article>

          <article className="value-card">
            <span>03</span>
            <h3>Inclusivity</h3>
            <p>
              Welcoming different styles, preferences,
              communities and lifestyles.
            </p>
          </article>

          <article className="value-card">
            <span>04</span>
            <h3>Ambition</h3>
            <p>
              Building a Ugandan brand with a vision
              that extends beyond borders.
            </p>
          </article>
        </div>
      </section>

      <section className="creative-section">
        <img
          src="/brand/aston-creative-photography.webp"
          alt="Aston Fashions creative photography"
        />

        <div className="creative-overlay">
          <span className="eyebrow">OUR PHILOSOPHY</span>
          <h2>Style Has No Borders.</h2>
          <p>
            Different identities. Different expressions.
            One world of fashion.
          </p>
        </div>
      </section>

      <section className="closing">
        <span className="eyebrow">BE PART OF THE JOURNEY</span>
        <h2>Discover Your Aston Style.</h2>
        <p>
          Explore fashion, discover new inspiration
          and experience the Aston Fashions vision.
        </p>

        <Link href="/" className="gold-button">
          SHOP ASTON FASHIONS →
        </Link>
      </section>

      <footer className="footer">
        <span>ASTON FASHIONS</span>
        <span>FASHION BEYOND BORDERS</span>
        <span>© 2026</span>
      </footer>

      <style jsx>{`
        .about-page {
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
  color: #e0bd72;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 3px;
  margin-top: 7px;
  text-shadow: 0 0 8px rgba(212, 179, 108, 0.18);
}

        .back-link {
          color: #d4b36c;
          text-decoration: none;
          font-size: 13px;
        }

        .hero {
          max-width: 1250px;
          margin: 65px auto 90px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
        }

        .hero-content {
          padding: 25px 0;
        }

        .eyebrow {
          color: #d4b36c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 4px;
        }

        .hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(42px, 6vw, 68px);
          font-weight: 400;
          line-height: 1.12;
          margin: 22px 0;
        }

        .hero h1 span,
        .values-heading h2 span {
          color: #d4b36c;
          font-style: italic;
        }

        .hero-content p,
        .section-text p,
        .closing p {
          color: #aaa49a;
          font-size: 14px;
          line-height: 1.9;
        }

        .hero-image img {
          width: 100%;
          height: 470px;
          object-fit: cover;
          border: 1px solid #51452f;
        }

        .gold-button {
          display: inline-block;
          background: #c3a365;
          color: #111;
          text-decoration: none;
          padding: 17px 24px;
          margin-top: 22px;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .gold-button:hover {
          background: #e0c58e;
        }

        .section {
          max-width: 1150px;
          margin: 100px auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 65px;
        }

        .section-image img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          border: 1px solid #51452f;
        }

        .section-text h2,
        .values-heading h2,
        .closing h2 {
          font-family: Georgia, serif;
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 400;
          line-height: 1.25;
          margin: 20px 0;
        }

        .vision {
          padding-top: 45px;
          border-top: 1px solid #34302a;
        }

        .values {
          max-width: 1150px;
          margin: 120px auto;
        }

        .values-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .values-heading p {
          color: #aaa49a;
          font-size: 13px;
        }

        .value-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        .value-card {
          background: #1a1a1a;
          border: 1px solid #403828;
          padding: 27px 22px;
        }

        .value-card > span {
          color: #d4b36c;
          font-size: 12px;
          font-weight: 800;
        }

        .value-card h3 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 400;
          margin: 23px 0 12px;
        }

        .value-card p {
          color: #aaa49a;
          font-size: 12px;
          line-height: 1.8;
        }

        .creative-section {
          max-width: 1150px;
          height: 430px;
          position: relative;
          margin: 100px auto;
          overflow: hidden;
          border: 1px solid #51452f;
          background: #1a1a1a;
        }

        .creative-section img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.48;
        }

        .creative-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 25px;
          background: rgba(0, 0, 0, 0.25);
        }

        .creative-overlay h2 {
          font-family: Georgia, serif;
          font-size: clamp(35px, 5vw, 55px);
          font-weight: 400;
          margin: 18px 0;
        }

        .creative-overlay p {
          color: #eee7d9;
          font-size: 14px;
          line-height: 1.8;
        }

        .closing {
          max-width: 750px;
          text-align: center;
          margin: 110px auto;
          padding: 55px 25px;
          border: 1px solid #51452f;
          background: #191919;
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

        @media (max-width: 800px) {
          .hero,
          .section {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .hero {
            margin: 45px auto 65px;
          }

          .hero-image img {
            height: 350px;
          }

          .section {
            margin: 70px auto;
          }

          .vision .section-text {
            order: 1;
          }

          .vision .section-image {
            order: 2;
          }

          .value-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .creative-section {
            height: 350px;
          }
        }

        @media (max-width: 500px) {
          .about-page {
            padding: 0 4%;
          }

          .header {
            min-height: 85px;
          }

          .brand {
            font-size: 18px;
          }

         .brand small {
  display: block;
  color: #ffd700;
  opacity: 1;
  font-size: 8px;
  font-weight: 900;
  letter-spacing: 2px;
  text-shadow: 0 0 3px #000;
}

          .back-link {
            font-size: 11px;
          }

          .hero-image img,
          .section-image img {
            height: 290px;
          }

          .value-grid {
            grid-template-columns: 1fr;
          }

          .creative-section {
            height: 300px;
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
