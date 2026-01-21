import { motion } from "framer-motion";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import {
  Star,
  Shield,
  Truck,
  Award,
  Sparkles,
  Heart,
  Mountain,
  Leaf,
  Sun,
} from "lucide-react";
import "../styles/Home.css";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const fadeInScale = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const Home = () => {
  const products = [
    {
      id: 1,
      name: "Premium Shilajit Resin – 20g",
      description:
        "Pure Himalayan Shilajit with 85+ trace minerals. Lab-tested for maximum potency and purity.",
      price: 1999,
      image:
        "https://lifeavedahealth.com/cdn/shop/files/Pure_himalayan_shilajit_resin_Life_Aveda.webp?v=1732611528",
      badge: "Best Seller",
      keyPoints: [
        "85+ Essential Minerals",
        "Lab Certified Pure",
        "30-Day Supply",
        "Traditional Processing",
      ],
    },
    {
      id: 2,
      name: "Elite Shilajit Resin – 30g",
      description:
        "Premium grade Shilajit sourced from 16,000+ feet altitude. Enhanced fulvic acid content.",
      price: 2999,
      image:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=500",
      badge: "Premium",
      keyPoints: [
        "16,000+ Feet Altitude",
        "80% Fulvic Acid",
        "45-Day Supply",
        "Violet Glass Jar",
      ],
    },
    {
      id: 3,
      name: "Shilajit Power Pack – 50g",
      description:
        "Best value pack for serious wellness enthusiasts. 2-month supply of pure Himalayan energy.",
      price: 4499,
      image:
        "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
      badge: "Value Pack",
      keyPoints: [
        "Best Value",
        "2-Month Supply",
        "Free Wooden Spoon",
        "Airtight Storage",
      ],
    },
  ];

  const features = [
    { icon: Shield, title: "Lab Tested", desc: "Certified purity & safety" },
    { icon: Star, title: "Premium Grade", desc: "Authentic Himalayan resin" },
    { icon: Truck, title: "Free Shipping", desc: "Across India" },
    { icon: Award, title: "30-Day Guarantee", desc: "Risk-free purchase" },
  ];

  const benefits = [
    {
      icon: "⚡",
      title: "Natural Energy",
      description: "Sustained vitality without crashes",
      color: "from-yellow-400 to-orange-500",
    },
    {
      icon: "🧠",
      title: "Mental Balance",
      description: "Enhanced focus & clarity",
      color: "from-purple-400 to-pink-500",
    },
    {
      icon: "💪",
      title: "Physical Strength",
      description: "Improved endurance & recovery",
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: "🛡️",
      title: "Immunity Boost",
      description: "Rich fulvic acid & antioxidants",
      color: "from-green-400 to-emerald-500",
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Mumbai, India",
      text: "Pure, grounding, and powerful. My energy levels improved naturally within 2 weeks!",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      location: "Delhi, India",
      text: "Best Shilajit I've tried. Authentic quality and noticeable results in focus and stamina.",
      rating: 5,
    },
    {
      name: "Amit Patel",
      location: "Bangalore, India",
      text: "Exceeded expectations! The purity is evident. Highly recommend for daily wellness.",
      rating: 5,
    },
  ];
  const galleryImages = [
    "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1600",
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600",
    "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1600",
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600",
  ];

  return (
    <div className="himalayan-theme overflow-hidden">
      {/* 🌄 HERO SECTION */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Hero />
      </motion.div>

      {/* 🏔️ MOUNTAIN DIVIDER */}
      <div className="mountain-divider"></div>

      {/* 🌟 FEATURES WITH PARALLAX */}
      <section className="relative py-24 himalayan-gradient overflow-hidden">
        {/* Animated Mountains Background */}
        <div className="mountain-bg-pattern"></div>

        {/* Floating Leaves */}
        <div className="floating-leaves"></div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 container mx-auto px-4"
        >
          <motion.div variants={fadeUp} className="text-center mb-16">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-green-800 px-6 py-3 rounded-full mb-6 shadow-lg"
            >
              <Mountain className="w-5 h-5" />
              <span className="font-semibold">Himalayan Excellence</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2F6F4E] mb-4">
              Why Choose Rivedic?
            </h2>
            <p className="text-lg text-[#6B6B5E] max-w-2xl mx-auto">
              From the sacred peaks to your wellness journey
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeInScale}
                  whileHover={{ scale: 1.05, y: -8 }}
                  className="ayurvedic-card p-8 text-center shadow-lg
                  hover:shadow-2xl transition-all duration-300"
                >
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-14 h-14 mx-auto mb-4 text-amber-700" />
                  </motion.div>
                  <h3 className="font-bold text-lg mb-2 text-green-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 🏔️ PRODUCTS SHOWCASE */}
      <section className="py-32 himalayan-snow relative overflow-hidden">
        {/* Decorative Mountains */}
        <div className="decorative-mountain left"></div>
        <div className="decorative-mountain right"></div>

        <motion.div
          className="container mx-auto px-4 relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-20">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-full mb-6 shadow-xl"
            >
              <Sparkles className="w-5 h-5" />
              <span className="font-semibold">Our Premium Collection</span>
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold text-[#2F6F4E] mb-6">
              Pure Himalayan Shilajit
            </h2>
            <p className="text-xl text-[#6B6B5E] max-w-2xl mx-auto">
              Hand-purified from pristine altitudes, tested for purity and
              potency
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                variants={fadeUp}
                whileHover={{ y: -12 }}
                className="relative"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div variants={fadeUp} className="text-center mt-16">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all flex items-center gap-2 mx-auto"
            >
              <Sun className="w-5 h-5" />
              Explore All Products
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* 🌱 BENEFITS GRID */}
      <section className="relative py-32 ayurvedic-pattern overflow-hidden">
        {/* Ayurvedic Leaf Pattern */}
        <div className="leaf-pattern"></div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 container mx-auto px-4"
        >
          <motion.div variants={fadeUp} className="text-center mb-20">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-6 py-3 rounded-full mb-6"
            >
              <Leaf className="w-5 h-5" />
              <span className="font-semibold">Ayurvedic Benefits</span>
            </motion.div>
            <h2 className="text-5xl font-bold text-[#2F6F4E] mb-4">
              Ancient Wisdom, Modern Benefits
            </h2>
            <p className="text-xl text-[#6B6B5E]">
              Time-tested wellness from the Himalayas
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                variants={fadeInScale}
                whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                className="relative group"
              >
                <div className="ayurvedic-card p-8 text-center h-full shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* Animated Background Gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}
                  />

                  <motion.div
                    className="text-6xl mb-4"
                    whileHover={{ scale: 1.2, rotate: 15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {benefit.icon}
                  </motion.div>
                  <h3 className="font-bold text-xl mb-3 text-[#2F6F4E]">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
      {/* 🖼️ GALLERY SLIDER */}
      <section className="gallery-section">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="gallery-title">From the Himalayas</h2>
          <p className="gallery-subtitle">
            A glimpse of purity, nature, and ancient wellness
          </p>
        </motion.div>

        <div className="gallery-slider">
          <motion.div
            className="gallery-track"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            }}
          >
            {[...galleryImages, ...galleryImages].map((img, i) => (
              <div className="gallery-image-wrapper" key={i}>
                <img src={img} alt="Gallery" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 🧘 TESTIMONIALS */}
      <section className="py-32 himalayan-snow relative overflow-hidden">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="container mx-auto px-4"
        >
          <motion.div variants={fadeUp} className="text-center mb-20">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-6 py-3 rounded-full mb-6 shadow-lg"
            >
              <Heart className="w-5 h-5 fill-current" />
              <span className="font-semibold">Customer Stories</span>
            </motion.div>
            <h2 className="text-5xl font-bold text-[#2F6F4E] mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-[#6B6B5E]">
              Real results from real people
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                variants={fadeInScale}
                whileHover={{ y: -8 }}
                className="ayurvedic-card p-10 shadow-xl hover:shadow-2xl transition-all duration-300 relative"
              >
                {/* Quote Icon */}
                <div className="absolute -top-4 -left-4 text-6xl text-green-200 font-serif">
                  "
                </div>

                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Star className="w-5 h-5 fill-[#C89B3C] text-[#C89B3C]" />
                    </motion.div>
                  ))}
                </div>

                <p className="text-[#5F5F52] mb-8 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-[#2F6F4E]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[#6B6B5E]">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
