import { motion } from "framer-motion";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { Star, Shield, Truck, Award } from "lucide-react";
import "../styles/Home.css";
import shilajitImg from "../assets/images/shilajit-hero.png.jpeg";
import himalayaTexture from "../assets/images/himalaya-texture.jpg";
import ayurvedicLeaf from "../assets/images/ayurvedic-leaf.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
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
        "Pure Himalayan Shilajit with 85+ trace minerals to restore natural vitality.",
      price: 1999,
      image: "src/assets/images/shilajit-hero.png.jpeg",
    },
  ];

  const features = [
    { icon: Shield, title: "Lab Tested", desc: "Certified purity & safety" },
    { icon: Star, title: "Premium Grade", desc: "Authentic Himalayan resin" },
    { icon: Truck, title: "Free Shipping", desc: "Across India" },
    { icon: Award, title: "30-Day Guarantee", desc: "Risk-free purchase" },
  ];

  const benefits = [
    { icon: "⚡", title: "Natural Energy", description: "Sustained vitality" },
    { icon: "🧠", title: "Mental Balance", description: "Focus & clarity" },
    { icon: "💪", title: "Physical Strength", description: "Endurance boost" },
    { icon: "🛡️", title: "Immunity", description: "Fulvic & antioxidants" },
  ];

  return (
    <div className="bg-[#F7F3E8] overflow-hidden">
      {/* 🌄 HERO */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Hero />
      </motion.div>

      {/* 🌄 FEATURES WITH PARALLAX */}
      <section className="relative py-24 bg-[#f7f3e8] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-[url('src/assets/images/himalaya-texture.jpg')]
          bg-cover bg-center opacity-[0.08]"
          initial={{ y: -40 }}
          whileInView={{ y: 40 }}
          transition={{ duration: 1.5 }}
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 container mx-auto px-4"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="p-6 text-center bg-white/70 backdrop-blur rounded-xl
                  hover:-translate-y-2 hover:shadow-2xl transition-all"
                >
                  <Icon className="w-12 h-12 mx-auto mb-4 text-green-700" />
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 🏔️ PRODUCT SECTION */}
      <section className="py-28 bg-[#EFE6D2]">
        <motion.div
          className="container mx-auto px-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-[#2F6F4E] mb-4">
              Our Himalayan Offering
            </h2>
            <p className="text-lg text-[#6B6B5E] max-w-xl mx-auto">
              Hand-purified Shilajit from pristine altitudes
            </p>
          </div>

          <div className="flex justify-center">
            <motion.div
              className="max-w-sm hover-zoom"
              whileHover={{ scale: 1.03 }}
            >
              <img
                src={products[0].image}
                className="mx-auto mb-6 animate-float"
                alt="Shilajit"
              />
              <ProductCard product={products[0]} />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 🌱 BENEFITS */}
      <section className="relative py-24 bg-[#f6f3e7] overflow-hidden">
        <div
          className="absolute inset-0 bg-[url('src/assets/images/ayurvedic-leaf.jpg')]
          bg-repeat bg-center opacity-[0.06]"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 container mx-auto px-4 grid md:grid-cols-4 gap-8"
        >
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="text-center bg-white/70 backdrop-blur p-6 rounded-xl"
            >
              <div className="text-4xl mb-3">{b.icon}</div>
              <h3 className="font-semibold">{b.title}</h3>
              <p className="text-sm text-gray-600">{b.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 🧘 TESTIMONIALS */}
      <section className="py-28 bg-[#EFE6D2]">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="container mx-auto px-4"
        >
          <h2 className="text-4xl font-bold text-[#2F6F4E] text-center mb-20">
            Trusted by Thousands
          </h2>

          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-[#FFFCF4] rounded-2xl p-8 shadow-md"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-5 h-5 fill-[#C89B3C] text-[#C89B3C]"
                    />
                  ))}
                </div>

                <p className="text-sm text-[#5F5F52] mb-6">
                  “Pure, grounding, and powerful. Energy improved naturally.”
                </p>

                <div className="font-semibold">Rajesh Kumar</div>
                <div className="text-sm text-[#6B6B5E]">Mumbai, India</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
