import { useEffect } from "react";
import "../styles/ReturnPolicy.css"; // reuse same policy CSS

const Terms = () => {
  useEffect(() => {
    document.title = "Terms & Conditions | Rivedic";
  }, []);

  return (
    <section className="return-policy">
      <div className="return-policy__container">

        {/* PAGE TITLE */}
        <h1 className="return-policy__title">
          Terms & Conditions – Rivedic
        </h1>

        {/* INTRO */}
        <div className="return-policy__card">
          <p className="return-policy__text">
            Welcome to Rivedic. These Terms & Conditions govern your access, use, and interaction
            with the Rivedic website, products, and services. By using our website or purchasing
            any product, you agree to be legally bound by these Terms.
          </p>
        </div>

        {/* ABOUT RIVEDIC */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">About Rivedic</h2>
          <p className="return-policy__text">
            Rivedic is an Ayurvedic wellness brand offering Shilajit-based supplements intended
            to support general health and well-being in accordance with traditional Ayurvedic principles.
          </p>
        </div>

        {/* ACCEPTANCE OF TERMS */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Acceptance of Terms</h2>
          <ul className="return-policy__list">
            <li>You agree to comply with these Terms & Conditions.</li>
            <li>You accept all policies including Shipping, Return & Refund, and Privacy Policy.</li>
            <li>Continued use of the website signifies acceptance of these Terms.</li>
          </ul>
        </div>

        {/* ELIGIBILITY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Eligibility to Use the Website</h2>
          <ul className="return-policy__list">
            <li>You must be 18 years or older.</li>
            <li>Minors must use the website under parental supervision.</li>
            <li>Rivedic may deny access or cancel orders if eligibility is not met.</li>
          </ul>
        </div>

        {/* PRODUCT DISCLAIMER */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Nature of Products</h2>
          <ul className="return-policy__list">
            <li>Products are Ayurvedic dietary supplements, not pharmaceutical drugs.</li>
            <li>Not a substitute for medical diagnosis or treatment.</li>
            <li>Results may vary depending on lifestyle and body type.</li>
          </ul>
        </div>

        {/* MEDICAL DISCLAIMER */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Medical Disclaimer</h2>
          <ul className="return-policy__list">
            <li>Products are not intended to diagnose, treat, cure, or prevent disease.</li>
            <li>Consult a healthcare professional before use if pregnant, medicated, or ill.</li>
            <li>Use at your own discretion and risk.</li>
          </ul>
        </div>

        {/* ORDERS */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Orders & Acceptance</h2>
          <ul className="return-policy__list">
            <li>Orders are subject to availability and confirmation.</li>
            <li>Rivedic may reject orders due to errors or suspected fraud.</li>
            <li>Order confirmation does not guarantee dispatch.</li>
          </ul>
        </div>

        {/* PRICING */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Pricing & Payments</h2>
          <ul className="return-policy__list">
            <li>Prices are subject to change without notice.</li>
            <li>Payments must be made via authorized gateways.</li>
            <li>Rivedic is not responsible for payment gateway failures.</li>
          </ul>
        </div>

        {/* SHIPPING */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Shipping & Delivery</h2>
          <ul className="return-policy__list">
            <li>Delivery timelines are estimates only.</li>
            <li>Delays may occur due to logistics or unforeseen circumstances.</li>
            <li>Customers must provide accurate shipping details.</li>
          </ul>
        </div>

        {/* RETURNS */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Returns, Replacements & Refunds</h2>
          <p className="return-policy__text">
            Governed by our Return & Refund Policy. Opened or used Shilajit products are non-returnable.
          </p>
        </div>

        {/* USER RESPONSIBILITIES */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">User Responsibilities</h2>
          <ul className="return-policy__list">
            <li>Do not engage in fraudulent or unlawful activities.</li>
            <li>Do not attempt unauthorized system access.</li>
            <li>Do not upload malicious content.</li>
          </ul>
        </div>

        {/* INTELLECTUAL PROPERTY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Intellectual Property Rights</h2>
          <p className="return-policy__text">
            All website content, logos, designs, and product concepts are the exclusive property of Rivedic.
          </p>
        </div>

        {/* LIABILITY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Limitation of Liability</h2>
          <ul className="return-policy__list">
            <li>Rivedic is not liable for indirect or consequential damages.</li>
            <li>Results may vary and are not guaranteed.</li>
            <li>Third-party delays are not Rivedic’s responsibility.</li>
          </ul>
        </div>

        {/* GOVERNING LAW */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Governing Law & Jurisdiction</h2>
          <p className="return-policy__text">
            These Terms are governed by the laws of India. Disputes will be subject to Indian courts.
          </p>
        </div>

        {/* CONTACT */}
        <div className="return-policy__card return-policy__contact">
          <h2 className="return-policy__heading">Contact Information</h2>
          <p>📧 Email: info@rivedic.com</p>
          <p>📞 Customer Support: +91 7000 3030 23</p>
        </div>

        {/* FINAL DISCLAIMER */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading return-policy__important">Final Disclaimer</h2>
          <p className="return-policy__alert">
            Ayurvedic products require time and consistency. Results may vary and are not a substitute for medical care.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Terms;
