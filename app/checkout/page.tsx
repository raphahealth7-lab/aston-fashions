
"use client";

export default function CheckoutPreview() {
  return (
    <main className="simple">
      <a className="brand" href="/">
        ASTON <span>FASHIONS</span>
      </a>

      <div className="panel">
        <div className="eyebrow">CHECKOUT CONCEPT</div>

        <h1>Delivery &amp; payment</h1>

        <p>
          This is a design preview only. It does not submit an order
          or process a payment.
        </p>

        <label>
          Destination country
          <select>
            <option>Uganda</option>
            <option>Kenya</option>
            <option>Tanzania</option>
            <option>Rwanda</option>
            <option>United Kingdom</option>
            <option>United States</option>
          </select>
        </label>

        <label>
          Payment method
          <select>
            <option>Mobile Money (subject to provider setup)</option>
            <option>Cash on delivery (where offered)</option>
            <option>Visa / Mastercard (secure provider checkout required)</option>
            <option>Bank transfer (manual confirmation)</option>
          </select>
        </label>

        <label>
          Delivery address
          <textarea placeholder="Enter delivery address when the real order system is ready" />
        </label>

        <button
          type="button"
          onClick={() =>
            alert("Preview only — ordering and payments are not connected yet.")
          }
        >
          Preview only
        </button>

        <a href="/">Back to home</a>
      </div>
    </main>
  );
}
