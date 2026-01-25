import { useEffect } from "react";
import "../styles/ReturnPolicy.css"; // reuse same legal page CSS

const PrivacyPolicy = () => {

  useEffect(() => {
    document.title = "Privacy Policy | Rivedic";
  }, []);

  return (
    <section className="return-policy">
      <div className="return-policy__container">

        {/* PAGE TITLE */}
        <h1 className="return-policy__title">
          Privacy Policy – Rivedic
        </h1>

        {/* INTRO */}
        <div className="return-policy__card">
          <p className="return-policy__text">
            Rivedic respects your privacy and is committed to protecting your personal information.
            This Privacy Policy explains how information is collected, used, stored, protected, and disclosed
            when you interact with our website, services, or customer support channels.
          </p>
        </div>

        {/* ABOUT RIVEDIC */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">About Rivedic</h2>
          <p className="return-policy__text">
            Rivedic is an Ayurvedic wellness brand offering Shilajit-based dietary supplements designed
            to support general health and well-being. We comply with applicable Indian laws, including
            the Information Technology Act, 2000 and related rules.
          </p>
        </div>

        {/* INFORMATION WE COLLECT */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Information We Collect</h2>
          <ul className="return-policy__list">
            <li>Personal details such as name, email, phone number, billing and shipping address.</li>
            <li>Technical data such as IP address, browser type, device information, and website usage data.</li>
            <li>Voluntarily shared health-related information (handled confidentially).</li>
          </ul>
        </div>

        {/* HOW WE COLLECT INFO */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">How We Collect Information</h2>
          <ul className="return-policy__list">
            <li>When you place an order, fill forms, or contact customer support.</li>
            <li>Automatically through cookies and analytics tools.</li>
            <li>Through surveys, promotions, or feedback forms.</li>
          </ul>
        </div>

        {/* USE OF INFORMATION */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Use of Collected Information</h2>
          <ul className="return-policy__list">
            <li>Process orders, payments, and deliveries.</li>
            <li>Send order updates, service notifications, and support responses.</li>
            <li>Improve website performance, content, and marketing strategies.</li>
            <li>Send promotional offers with user consent (opt-out anytime).</li>
          </ul>
        </div>

        {/* AYURVEDIC DISCLAIMER */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Ayurvedic Product Disclaimer</h2>
          <p className="return-policy__text">
            Rivedic products are Ayurvedic wellness supplements and not intended to diagnose,
            treat, cure, or prevent any disease. Health information shared is not used for medical advice.
          </p>
        </div>

        {/* COOKIES */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Cookies and Tracking Technologies</h2>
          <p className="return-policy__text">
            We use cookies to enhance user experience, maintain sessions, and analyze website traffic.
            You may disable cookies in your browser settings, but some features may not function properly.
          </p>
        </div>

        {/* PAYMENT SECURITY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Payment Information Security</h2>
          <p className="return-policy__text">
            All payments are processed via secure third-party gateways. Rivedic does not store
            credit/debit card details, CVV, or OTP information.
          </p>
        </div>

        {/* DATA SECURITY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Data Security Measures</h2>
          <ul className="return-policy__list">
            <li>Secure servers and encrypted connections.</li>
            <li>Restricted access and system monitoring.</li>
            <li>Despite efforts, no system is 100% secure.</li>
          </ul>
        </div>

        {/* SHARING INFO */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Sharing of Information</h2>
          <ul className="return-policy__list">
            <li>With logistics partners for delivery.</li>
            <li>With payment processors for transactions.</li>
            <li>When required by law or government authorities.</li>
          </ul>
        </div>

        {/* THIRD PARTY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Third-Party Websites</h2>
          <p className="return-policy__text">
            Our website may contain links to external websites. Rivedic is not responsible for their
            privacy practices or content. Please review their privacy policies separately.
          </p>
        </div>

        {/* CHILDREN PRIVACY */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Children’s Privacy</h2>
          <p className="return-policy__text">
            Rivedic does not knowingly collect personal data from individuals under 18 years of age.
            If such data is identified, it will be deleted promptly.
          </p>
        </div>

        {/* MARKETING */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Marketing Communications</h2>
          <p className="return-policy__text">
            Promotional messages are sent only with user consent. You may unsubscribe at any time.
            Service-related messages will still be sent for order processing.
          </p>
        </div>

        {/* USER RIGHTS */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">User Rights and Choices</h2>
          <ul className="return-policy__list">
            <li>Access, correct, or delete your personal data.</li>
            <li>Withdraw consent for data processing.</li>
            <li>Identity verification may be required.</li>
          </ul>
        </div>

        {/* DATA RETENTION */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Data Retention</h2>
          <p className="return-policy__text">
            Personal data is retained only as long as necessary for legal, operational,
            and contractual purposes, after which it is securely deleted or anonymized.
          </p>
        </div>

        {/* POLICY UPDATES */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Changes to This Privacy Policy</h2>
          <p className="return-policy__text">
            Rivedic may update this policy at any time. Continued use of the website signifies acceptance of changes.
          </p>
        </div>

        {/* LEGAL */}
        <div className="return-policy__card">
          <h2 className="return-policy__heading">Legal Compliance & Jurisdiction</h2>
          <p className="return-policy__text">
            This policy is governed by Indian laws. Any disputes shall be subject to Indian courts.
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
            Rivedic values your trust and uses your information responsibly to provide a secure and transparent wellness experience.
          </p>
        </div>

      </div>
    </section>
  );
};

export default PrivacyPolicy;
