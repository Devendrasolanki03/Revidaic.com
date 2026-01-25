import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

/* WhatsApp Floating Button */
const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/7000303023?text=Hello%20I%20need%20support"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        backgroundColor: "white",
        padding: "8px",
        borderRadius: "50%",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        zIndex: 9999,
      }}
    >
      <img
        src="public/WhatsApp.png"
        alt="WhatsApp"
        style={{ width: "50px", height: "50px" }}
      />
    </a>
  );
};

const Footer = () => {
  return (
    <>
      <footer className="bg-gray-50 text-black">
        <div className="container mx-auto px-4 py-12">

            {/* Mailing List Section */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold mb-4">JOIN OUR MAILING LIST</h3>
            <div className="flex max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 text-black border border-gray-300 rounded-l-md outline-none"
              />
              <button className="bg-black text-white px-5 py-2 rounded-r-md hover:bg-gray-800">
                →
              </button>
            </div>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-200 pt-8">

            <div>
              <h4 className="font-bold text-lg mb-3">ABOUT US</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/about-us" className="hover:text-green-700">About Rivedic</Link></li>
                <li><Link to="/our-story" className="hover:text-green-700">Our Story</Link></li>
                <li><Link to="/blog" className="hover:text-green-700">Blog</Link></li>
                <li><Link to="/lab-reports" className="hover:text-green-700">Lab Reports</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-3">OTHER LINKS</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/privacy-policy" className="hover:text-green-700">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-green-700">Terms & Conditions</Link></li>
                <li><Link to="/shipping-policy" className="hover:text-green-700">Shipping Policy</Link></li>
                <li><Link to="/cancellation-policy" className="hover:text-green-700">Cancellation Policy</Link></li>
              </ul>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-8 text-gray-600">
            <a href="#" className="hover:text-green-700"><Instagram /></a>
            <a href="#" className="hover:text-green-700"><Facebook /></a>
            <a href="#" className="hover:text-green-700"><Twitter /></a>
          </div>
        {/* Payment & Marketplace Section */} <div className="mt-10 text-sm text-gray-600"> <p className="mb-3">Also available on:</p> <div className="flex gap-4 flex-wrap"> <img src="public/amazon.png" className="h-6" /> <img src="public/flipkart.png" className="h-6" /> </div> <p className="mt-4 mb-3">We Accept:</p> <div className="flex gap-4 flex-wrap"> <img src="public/bhim_upi.png" className="h-6" /> <img src="public/rupay.png" className="h-6" /> <img src="public/visa.png" className="h-6" /> <img src="public/PhonePay.png" className="h-6" /> </div> </div>
          {/* Bottom */}
          <div className="text-center text-xs text-gray-500 mt-8 border-t border-gray-200 pt-4">
            © 2026 Rivedic. All Rights Reserved.
          </div>

        </div>
      </footer>

      {/* WhatsApp Floating Icon */}
      <WhatsAppButton />
    </>
  );
};

export default Footer;
