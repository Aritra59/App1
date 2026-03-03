import React, { useState } from "react";
import { UPI_ID, UPI_DEEP_LINK } from "../config";

const WHATSAPP_LINK =
  "https://wa.me/919625737715?text=Hi%2C%20I%20have%20paid%20%E2%82%B949%20for%20the%20Nomad%20Tutor%20Apps%20chapter.%20Here%20is%20my%20payment%20screenshot.";

function PaymentInstructions() {
  const [copied, setCopied] = useState(false);

  const handleCopyUPI = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  return (
    <div id="pay" className="payment-section">
      <h2 className="section-heading">Get this chapter for ₹49</h2>

      {/* Option 1: Tap to Pay (primary) */}
      <div className="payment-option">
        <a href={UPI_DEEP_LINK} className="cta-main">
          Tap to Pay ₹49 & Unlock Full Chapter
        </a>
      </div>

      <div className="payment-divider">— OR —</div>

      {/* Option 2: UPI ID */}
      <div className="payment-option">
        <p className="payment-option-label">Pay manually via UPI ID</p>
        <div className="upi-row">
          <code className="upi-id">{UPI_ID}</code>
          <button type="button" className="btn btn-copy" onClick={handleCopyUPI}>
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* WhatsApp */}
      <div className="whatsapp-block">
        <p>After payment, tap the WhatsApp button below and send:</p>
        <ul>
          <li>Payment screenshot</li>
          <li>Parent name</li>
          <li>Child name</li>
          <li>Class</li>
        </ul>
        <p>We will send your access link on WhatsApp.</p>
        <a href={WHATSAPP_LINK} className="btn btn-whatsapp">
          Message us on WhatsApp
        </a>
      </div>

      <div className="notice">
        For this first set of 50 parents, we use a personal UPI ID. You will always receive your chapter link and confirmation on WhatsApp.
      </div>
    </div>
  );
}

export default PaymentInstructions;
