import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

// IMPORT IMAGES (CORRECT PATH)
import amazon from "../assets/images/amazon.png";
import flipkart from "../assets/images/flipkart.png";
import bhim from "../assets/images/bhim_upi.png";
import rupay from "../assets/images/rupay.png";
import visa from "../assets/images/visa.png";
import phonepe from "../assets/images/PhonePay.png";
import whatsapp from "../assets/images/WhatsApp.png";


/* WhatsApp Floating Button */
const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/917000303023?text=Hello%20I%20need%20support"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 bg-white p-2 rounded-full shadow-lg z-[9999]"
    >
      <img src={whatsapp} alt="WhatsApp" className="w-12 h-12" />
    </a>
  );
};

const Footer = () => {
  return (
    <>
     <footer className="bg-gray-50 text-black border-t border-gray-200">
  <div className="container mx-auto px-6 py-12">

    {/* TOP GRID */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

      {/* MAILING LIST */}
      <div>
        <h3 className="text-xl font-bold mb-4">JOIN OUR MAILING LIST</h3>
        <div className="flex w-full max-w-sm">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 border border-gray-300 rounded-l-md outline-none"
          />
          <button className="bg-black text-white px-4 rounded-r-md">
            →
          </button>
        </div>
      </div>

      {/* ABOUT */}
      <div>
        <h4 className="font-bold text-lg mb-3">ABOUT US</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li><Link to="/about-us">About Rivedic</Link></li>
          <li><Link to="/our-story">Our Story</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/lab-reports">Lab Reports</Link></li>
        </ul>
      </div>

    {/* OTHER LINKS */}
<div>
  <h4 className="font-bold text-lg mb-3">OTHER LINKS</h4>

  <ul className="text-sm text-gray-600 space-y-2">
    <li className="whitespace-nowrap">
      <Link to="/privacy-policy">Privacy Policy</Link>
    </li>

    <li className="whitespace-nowrap">
      <Link to="/terms">Terms & Conditions</Link>
    </li>

    <li className="whitespace-nowrap">
      <Link to="/shipping-policy">Shipping Policy</Link>
    </li>

    <li className="whitespace-nowrap">
      <Link to="/return-refund-policy">Return & Refund Policy</Link>
    </li>
  </ul>
</div>


      {/* PAYMENT SECTION */}
      <div>
        <p className="font-bold mb-3">Also available on</p>
        <div className="flex gap-3 mb-4">
          <img src={amazon} className="h-6" />
          <img src={flipkart} className="h-6" />
        </div>

        <p className="font-bold mb-2">We Accept</p>
        <div className="flex gap-3 flex-wrap">
          <img src={bhim} className="h-6" />
          <img src={rupay} className="h-6" />
          <img src={visa} className="h-6" />
          <img src={phonepe} className="h-6" />
        </div>
      </div>

    </div>

    {/* SOCIAL ICONS */}
    <div className="flex gap-5 mt-8 text-gray-600">
      <Instagram />
      <Facebook />
      <Twitter />
    </div>

    {/* BOTTOM COPYRIGHT */}
    <div className="text-center text-sm text-gray-500 mt-8 border-t pt-4">
      © 2026 Rivedic. All Rights Reserved.
    </div>

  </div>
</footer>


      <WhatsAppButton />
    </>
  );
};

export default Footer;
