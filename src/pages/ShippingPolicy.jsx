import { useEffect } from "react";
import "../styles/ReturnPolicy.css"; // reuse legal policy CSS

const ShippingPolicy = () => {

  useEffect(() => {
    document.title = "Shipping Policy | Rivedic";
  }, []);

  return (
    <section className="return-policy">
      <div className="return-policy__container">

        {/* PAGE TITLE */}
        <h1 className="return-policy__title">
          Shipping Policy – Rivedic
        </h1>

        {/* INTRO */}
        <div className="return-policy__card">
          <p className="return-policy__text">
            This Shipping Policy outlines the terms and conditions related to shipping, handling,
            dispatch, delivery, and transportation of products purchased from Rivedic.
            By placing an order, you agree to be bound by this Shipping Policy.
          </p>
        </div>

        {/* ABOUT SHIPPING */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">About Shipping at Rivedic</h2>
          <p className="return-policy__text">
            Rivedic is an Ayurvedic wellness brand offering Shilajit-based dietary supplements.
            Special care is taken in packaging and transportation to maintain product quality and safety.
          </p>
        </div>

        {/* SHIPPING COVERAGE */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Shipping Coverage Area</h2>
          <ul className="return-policy__list">
            <li>Shipping is available across most serviceable pin codes in India.</li>
            <li>Delivery availability depends on logistics partner serviceability.</li>
            <li>International shipping is currently not available.</li>
          </ul>
        </div>

        {/* ORDER CONFIRMATION */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Order Placement & Confirmation</h2>
          <ul className="return-policy__list">
            <li>Order confirmation is sent via email/SMS after placing an order.</li>
            <li>Confirmation does not guarantee dispatch or delivery.</li>
            <li>Orders may be cancelled due to fraud, errors, or incorrect details.</li>
          </ul>
        </div>

        {/* PROCESSING TIME */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Order Processing Timeline</h2>
          <ul className="return-policy__list">
            <li>Orders are processed within 24–48 business hours.</li>
            <li>Delays may occur during sales, holidays, or operational constraints.</li>
            <li>Customers will be notified of significant delays.</li>
          </ul>
        </div>

        {/* QUALITY INSPECTION */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Quality Inspection Before Dispatch</h2>
          <p className="return-policy__text">
            Every product undergoes quality checks including seal verification, packaging integrity,
            and batch validation before dispatch.
          </p>
        </div>

        {/* PACKAGING */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Packaging Standards</h2>
          <ul className="return-policy__list">
            <li>Sealed primary containers</li>
            <li>Protective inner packaging (bubble wrap)</li>
            <li>Strong outer cardboard boxes</li>
            <li>Extra protection for fragile products</li>
          </ul>
        </div>

        {/* LOGISTICS */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Logistics & Courier Partners</h2>
          <p className="return-policy__text">
            Rivedic uses reputed courier partners. Delivery timelines depend on courier networks and external factors.
          </p>
        </div>

        {/* DELIVERY TIME */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Estimated Delivery Timelines</h2>
          <ul className="return-policy__list">
            <li>Metro cities: 2–4 business days</li>
            <li>Tier-2 cities: 3–6 business days</li>
            <li>Remote areas: 5–8 business days</li>
          </ul>
        </div>

        {/* SHIPPING CHARGES */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Shipping Charges</h2>
          <p className="return-policy__text">
            Shipping charges depend on order value, location, and promotions. Final charges are displayed at checkout.
          </p>
        </div>

        {/* FREE SHIPPING */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Free Shipping Offers</h2>
          <p className="return-policy__text">
            Free shipping may be offered during promotions or above a minimum order value. Terms may change without notice.
          </p>
        </div>

        {/* TRACKING */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Order Dispatch & Tracking</h2>
          <ul className="return-policy__list">
            <li>Tracking details shared via email/SMS after dispatch.</li>
            <li>Tracking may take up to 24 hours to become active.</li>
          </ul>
        </div>

        {/* DELIVERY ATTEMPTS */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Delivery Attempts</h2>
          <p className="return-policy__text">
            Courier partners typically make 2–3 delivery attempts before marking the shipment undeliverable.
          </p>
        </div>

        {/* CUSTOMER RESPONSIBILITIES */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Customer Responsibilities</h2>
          <ul className="return-policy__list">
            <li>Provide correct shipping address and contact details.</li>
            <li>Be available during delivery attempts.</li>
            <li>Respond to courier calls/messages.</li>
          </ul>
        </div>

        {/* UNDELIVERABLE */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Undeliverable Shipments</h2>
          <p className="return-policy__text">
            Orders may be returned due to incorrect address, refusal, or non-serviceable location. Re-shipping charges may apply.
          </p>
        </div>

        {/* ADDRESS CHANGE */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Address Modification Requests</h2>
          <p className="return-policy__text">
            Address changes are allowed only before dispatch. Changes are not possible after dispatch.
          </p>
        </div>

        {/* DAMAGED PACKAGE */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Damaged or Tampered Packages</h2>
          <p className="return-policy__text">
            If a package appears damaged or tampered, refuse delivery or report within 48 hours with photos/videos.
          </p>
        </div>

        {/* DELAYED DELIVERY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Delayed Deliveries</h2>
          <p className="return-policy__text">
            Delays may occur due to weather, strikes, technical failures, or force majeure events. Rivedic is not liable for such delays.
          </p>
        </div>

        {/* FORCE MAJEURE */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Force Majeure</h2>
          <p className="return-policy__text">
            Rivedic is not responsible for delays caused by natural disasters, pandemics, government actions, or system failures.
          </p>
        </div>

        {/* RETURNS DUE TO DELIVERY FAILURE */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Shipment Returns Due to Delivery Failure</h2>
          <p className="return-policy__text">
            Returned shipments may be re-shipped with charges or refunded after inspection as per policy.
          </p>
        </div>

        {/* LIABILITY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Liability & Risk Transfer</h2>
          <p className="return-policy__text">
            Risk transfers to the customer upon successful delivery. Rivedic is responsible only until delivery.
          </p>
        </div>

        {/* POLICY UPDATES */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Policy Modifications</h2>
          <p className="return-policy__text">
            Rivedic may modify this policy anytime without prior notice. Continued use implies acceptance.
          </p>
        </div>

        {/* LEGAL */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Legal Compliance</h2>
          <p className="return-policy__text">
            This policy is governed by Indian laws. Disputes fall under Indian court jurisdiction.
          </p>
        </div>

        {/* CONTACT */}
        <div className="return-policy__card return-policy__contact">
          <h2 className="return-policy__heading">Contact Information</h2>
          <p>📧 Email: info@rivedic.com</p>
          <p>📞 Customer Support: +91 7000 3030 23</p>
        </div>

        {/* FINAL STATEMENT */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading return-policy__important">Final Statement</h2>
          <p className="return-policy__alert">
            Rivedic aims to provide a reliable and transparent shipping experience. By ordering, you agree to this Shipping Policy.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ShippingPolicy;
