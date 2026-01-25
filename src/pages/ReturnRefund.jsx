import { useEffect } from "react";
import "../styles/ReturnPolicy.css";

const ReturnRefund = () => {

  useEffect(() => {
    document.title = "Return & Refund Policy | Rivedic";
  }, []);

  return (
    <section className="return-policy">
      <div className="return-policy__container">

        {/* PAGE TITLE */}
        <h1 className="return-policy__title">
          Cancellation, Returns & Refunds Policy – Rivedic
        </h1>

        {/* INTRO */}
        <div className="return-policy__card">
          <p className="return-policy__text">
            At Rivedic, we are committed to providing a transparent and fair experience to our customers.
            This Cancellation, Returns & Refunds Policy outlines the conditions under which cancellations,
            returns, replacements, and refunds are processed. Please read this policy carefully before placing an order.
          </p>
        </div>

        {/* CANCELLATION POLICY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Cancellation Policy</h2>
          <ul className="return-policy__list">
            <li>Order cancellations are accepted only if the order has not been dispatched.</li>
            <li>Once an order has been shipped, it cannot be cancelled.</li>
            <li>Rivedic reserves the right to cancel fraudulent or incorrect orders without notice.</li>
          </ul>
        </div>

        {/* CANCELLATION BEFORE SHIPMENT */}
        <div className="return-policy__card">
          <h3 className="return-policy__subheading">Cancellation Before Shipment</h3>
          <p className="return-policy__text">📧 Email: <b>info@rivedic.com</b></p>
          <p className="return-policy__text">📞 Customer Care: <b>+91 7000 3030 23</b></p>
          <p className="return-policy__text">🕘 Support Hours: Monday to Sunday, 10:00 AM – 7:00 PM</p>
          <p className="return-policy__text">Refunds will be processed within 2–5 business days after approval.</p>
          <p className="return-policy__alert">⚠️ Orders cannot be cancelled after dispatch.</p>
        </div>

        {/* REFUND FOR CANCELLED ORDERS */}
        <div className="return-policy__card">
          <h3 className="return-policy__subheading">Refund for Cancelled Orders</h3>
          <ul className="return-policy__list">
            <li>Refund within 2–5 business days</li>
            <li>Refund to original payment method</li>
            <li>Additional 2–3 days for bank processing</li>
          </ul>
        </div>

        {/* DISCOUNT POLICY */}
        <div className="return-policy__card">
          <h3 className="return-policy__subheading">Discount Coupons & Promotional Offers</h3>
          <p className="return-policy__text">
            Discount coupons or promotional offers are one-time use only and will not be reissued after cancellation.
          </p>
        </div>

        {/* RETURNS & REFUNDS */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Returns, Replacements & Refunds</h2>
          <p className="return-policy__text">
            Due to the nature of Ayurvedic health supplements, Rivedic follows a controlled return policy for hygiene and safety.
          </p>

          <h3 className="return-policy__subheading">How to Return a Product</h3>
          <ul className="return-policy__list">
            <li>Product damaged</li>
            <li>Product leaking</li>
            <li>Wrong product delivered</li>
          </ul>
        </div>

        {/* RETURN PROCESS */}
        <div className="return-policy__card">
          <h3 className="return-policy__subheading">Return / Replacement Process</h3>
          <ol className="return-policy__list">
            <li>Email us within 5 days at <b>info@rivedic.com</b></li>
            <li>Share Order ID, reason, images/video, and invoice copy</li>
            <li>Reverse pickup arranged in 4–7 business days after approval</li>
          </ol>

          <p className="return-policy__text">
            Refund or replacement will be initiated only after product inspection and verification.
          </p>
        </div>

        {/* RETURN NOT ACCEPTED */}
        <div className="return-policy__card">
          <h3 className="return-policy__subheading">Return Not Accepted If</h3>
          <ul className="return-policy__list">
            <li>Packaging or seals damaged</li>
            <li>Batch number tampered</li>
            <li>Request raised after 5 days</li>
            <li>Free/promotional product</li>
            <li>Product opened or used</li>
          </ul>

          <p className="return-policy__alert">
            👉 Opened or used Shilajit products are NON-returnable and NON-refundable.
          </p>
        </div>

        {/* DAMAGED PRODUCT */}
        <div className="return-policy__card">
          <h3 className="return-policy__heading">Damaged or Incorrect Product Received</h3>
          <p className="return-policy__text">
            Contact us within 5 days with photos/videos and invoice copy. Replacement or refund will be processed after verification.
          </p>
        </div>

        {/* FREE GIFT POLICY */}
        <div className="return-policy__card">
          <h3 className="return-policy__subheading">Free Gift Policy</h3>
          <p className="return-policy__text">
            Free gifts must be returned with the main product. Failure may result in refund rejection.
          </p>
        </div>

        {/* PARTIAL RETURNS */}
        <div className="return-policy__card">
          <h3 className="return-policy__subheading">Partial Returns</h3>
          <p className="return-policy__text">
            Partial returns are allowed if the returned product is unopened and associated free gifts are returned.
          </p>
        </div>

        {/* REFUND TIMELINE */}
        <div className="return-policy__card">
          <h3 className="return-policy__heading">Refund Timeline</h3>
          <ul className="return-policy__list">
            <li>Refund within 2–5 business days after inspection</li>
            <li>COD customers must share bank details</li>
            <li>Bank transfer may take 2–3 extra days</li>
          </ul>
        </div>

        {/* CASES FOR REFUND */}
        <div className="return-policy__card">
          <h3 className="return-policy__heading">Cases Where Refund Is Applicable</h3>
          <ul className="return-policy__list">
            <li>Order cancelled before shipment</li>
            <li>Customer refused delivery</li>
            <li>Customer unavailable during delivery</li>
            <li>Incorrect or unreachable address</li>
          </ul>
        </div>

        {/* POLICY UPDATES */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Policy Updates</h2>
          <p className="return-policy__text">
            Rivedic reserves the right to modify this policy anytime without prior notice.
          </p>
        </div>

        {/* CONTACT */}
        <div className="return-policy__card return-policy__contact">
          <h2 className="return-policy__heading">Contact Information</h2>
          <p>📧 Email: info@rivedic.com</p>
          <p>📞 Customer Care: +91 7000 3030 23</p>
        </div>

        {/* IMPORTANT NOTICE */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading return-policy__important">Important Notice</h2>
          <p className="return-policy__alert">
            Rivedic Shilajit is an Ayurvedic supplement. Opened or used products are NOT eligible for return or refund.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ReturnRefund;
