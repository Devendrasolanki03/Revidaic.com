import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import AboutUs from "./pages/AboutUs";
import OurStory from "./pages/OurStory";
import Benefits from "./pages/Benefits";
import LabReports from "./pages/LabReports";

import ShippingPolicy from "./pages/ShippingPolicy";
import ReturnRefund from "./pages/ReturnRefund";
import Terms from "./pages/Terms";
import PrivacyPolicy from "./pages/PrivacyPolicy";



import ContactUs from "./pages/ContactUs";

// Admin
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import Orders from "./admin/Orders";
import Reports from "./admin/Reports";

/* ===================== ROUTES ===================== */
function AppRoutes() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop /> {/* ✅ GLOBAL SCROLL FIX */}
      {!isAdminRoute && <Header />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/lab-reports" element={<LabReports />} />
      
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
<Route path="/return-refund-policy" element={<ReturnRefund />} />
<Route path="/terms" element={<Terms />} />


<Route path="/privacy-policy" element={<PrivacyPolicy />} />


        
          <Route path="/contact-us" element={<ContactUs />} />

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="orders" element={<Orders />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

/* ===================== ROOT ===================== */
function App() {
  return (
    <Router basename="/Revidaic.com">
      <AppRoutes />
    </Router>
  );
}

export default App;
