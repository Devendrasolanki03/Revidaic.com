import "../styles/ReturnPolicy.css";

const ReturnPolicy = () => {
  return (
    <section className="return-policy">
      <div className="return-policy__container">

        {/* Page Title */}
        <h1 className="return-policy__title">
          Cancellation, Returns & Refunds Policy – Rivedic
        </h1>

        <div className="return-policy__card">
          <p className="return-policy__text">
            At Rivedic, we are committed to providing a transparent and fair experience to our customers.
            This policy outlines the conditions under which cancellations, returns, replacements, and refunds are processed.
            Please read this policy carefully before placing an order.
          </p>
        </div>

        {/* Cancellation Policy */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Cancellation Policy</h2>
          <ul className="return-policy__list">
            <li>Order cancellations are accepted only before dispatch.</li>
            <li>Once shipped, orders cannot be cancelled.</li>
            <li>Rivedic may cancel fraudulent or incorrect orders at its discretion.</li>
          </ul>

          <h3 className="return-policy__subheading">Cancellation Before Shipment</h3>
          <p className="return-policy__text">📧 Email: <b>info@rivedic.com</b></p>
          <p className="return-policy__text">📞 Customer Care: <b>+91 7000 3030 23</b></p>
          <p className="return-policy__text">🕘 Support Hours: Monday to Sunday, 10:00 AM – 7:00 PM</p>
          <p className="return-policy__text">Refund processed within 2–5 business days after approval.</p>

          <h3 className="return-policy__subheading">Refund for Cancelled Orders</h3>
          <ul className="return-policy__list">
            <li>Refund within 2–5 business days</li>
            <li>Refund to original payment method</li>
            <li>Bank processing may take 2–3 additional days</li>
          </ul>

          <h3 className="return-policy__subheading">Discount Coupons & Promotional Offers</h3>
          <p className="return-policy__text">
            Coupons and promotional discounts are one-time use and will not be reissued after cancellation.
          </p>
        </div>

        {/* Returns Policy */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Returns, Replacements & Refunds</h2>
          <p className="return-policy__text">
            Due to the nature of Ayurvedic supplements, Rivedic follows a controlled return policy for hygiene and safety.
          </p>

          <h3 className="return-policy__subheading">How to Return a Product</h3>
          <ul className="return-policy__list">
            <li>Product damaged</li>
            <li>Product leaking</li>
            <li>Wrong product delivered</li>
          </ul>

          <h3 className="return-policy__subheading">Return / Replacement Process</h3>
          <ol className="return-policy__list">
            <li>Email within 5 days at info@rivedic.com</li>
            <li>Share Order ID, reason, images/video, and invoice</li>
            <li>Reverse pickup arranged in 4–7 business days</li>
          </ol>

          <p className="return-policy__text">
            Refund or replacement will be initiated after product inspection with original packaging and intact seals.
          </p>

          <h3 className="return-policy__subheading">Return Not Accepted If</h3>
          <ul className="return-policy__list">
            <li>Packaging or seals damaged</li>
            <li>Batch number tampered</li>
            <li>Request after 5 days</li>
            <li>Free or promotional product</li>
            <li>Product opened or used</li>
          </ul>

          <p className="return-policy__alert">
            For hygiene and safety reasons, opened or used Shilajit products are NON-returnable and NON-refundable.
          </p>
        </div>

        {/* Refund & Delivery Issues */}
        <div className="return-policy__card">
          <h3 className="return-policy__heading">Damaged or Incorrect Product</h3>
          <p className="return-policy__text">
            Contact us within 5 days with images/videos and invoice copy. Replacement or refund will be processed after verification.
          </p>

          <h3 className="return-policy__subheading">Free Gift Policy</h3>
          <p className="return-policy__text">
            Free gifts must be returned with the main product. Failure may reject refund requests.
          </p>

          <h3 className="return-policy__subheading">Partial Returns</h3>
          <p className="return-policy__text">
            Partial returns allowed only if products are unopened and associated free gifts are returned.
          </p>

          <h3 className="return-policy__subheading">Refund Timeline</h3>
          <ul className="return-policy__list">
            <li>Refund within 2–5 business days after inspection</li>
            <li>COD customers must share bank details</li>
            <li>Bank transfers may take 2–3 additional days</li>
          </ul>

          <h3 className="return-policy__subheading">Cases Where Refund Is Applicable</h3>
          <ul className="return-policy__list">
            <li>Order cancelled before shipment</li>
            <li>Customer refused delivery</li>
            <li>Customer unavailable during delivery attempts</li>
            <li>Incorrect or unreachable address</li>
          </ul>
        </div>

        {/* Policy Updates */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Policy Updates</h2>
          <p className="return-policy__text">
            Rivedic may update this policy anytime without notice. Customers should review periodically.
          </p>
        </div>

        {/* Contact */}
        <div className="return-policy__card return-policy__contact">
          <h2 className="return-policy__heading">Contact Information</h2>
          <p className="return-policy__text">📧 Email: info@rivedic.com</p>
          <p className="return-policy__text">📞 Customer Care: +91 7000 3030 23</p>
        </div>

        {/* Important Notice */}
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

export default ReturnPolicy;
