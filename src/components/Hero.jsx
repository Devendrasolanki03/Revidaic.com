import { motion } from "framer-motion";
import { ArrowRight, Mountain, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import shilajitImg from "../assets/images/shilajit.png";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-green-50 via-amber-50 to-green-100 py-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Mountain Silhouettes */}
        <div className="absolute bottom-0 left-0 w-full h-64 opacity-10">
          <svg viewBox="0 0 1200 200" className="w-full h-full">
            <path
              d="M0 200 L300 50 L600 120 L900 30 L1200 100 L1200 200 Z"
              fill="#2F6F4E"
            />
          </svg>
        </div>

        {/* Floating Particles */}
        <motion.div
          className="absolute top-20 right-20 w-3 h-3 bg-amber-400 rounded-full opacity-60"
          animate={{ y: [0, -30, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute top-40 left-20 w-2 h-2 bg-green-400 rounded-full opacity-60"
          animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>100% Pure Himalayan Shilajit</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Nature&apos;s Most Powerful{" "}
              <span className="text-green-700 relative">
                Wellness Secret
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="8"
                  viewBox="0 0 200 8"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,5 Q50,0 100,5 T200,5"
                    stroke="#C89B3C"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 mb-8 leading-relaxed"
            >
              Experience the ancient power of pure Shilajit resin, harvested
              from the pristine Himalayan mountains. Boost energy, enhance
              vitality, and unlock your peak performance.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link
                to="/product/1"
                className="group bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="#benefits"
                className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 rounded-full font-semibold transition-all"
              >
                Learn More
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-green-700">85+</div>
                <div className="text-sm text-gray-600">Minerals</div>
              </div>

              <div className="w-px bg-gray-300"></div>

              <div className="text-center">
                <div className="text-3xl font-bold text-green-700">100%</div>
                <div className="text-sm text-gray-600">Pure</div>
              </div>

              <div className="w-px bg-gray-300"></div>

              <div className="text-center">
                <div className="text-3xl font-bold text-green-700">Lab</div>
                <div className="text-sm text-gray-600">Tested</div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-green-200 to-amber-200 rounded-3xl p-8 shadow-2xl">
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="aspect-square bg-white/50 backdrop-blur-sm rounded-2xl flex items-center justify-center"
              >
                <div className="text-center p-8">
                  {/* PRODUCT IMAGE */}
                  <img
                    src={shilajitImg}
                    alt="Pure Himalayan Shilajit Resin"
                    className="
                       w-[100%] h-[100%]
                       mx-auto mb-4
                      object-contain
                  drop-shadow-2xl
                   "
                  />

                  <div className="text-2xl font-bold text-gray-800">
                    Shilajit Resin
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    Premium Quality
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Rating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="text-4xl">⭐</div>
                <div>
                  <div className="font-bold text-2xl text-green-700">4.9/5</div>
                  <div className="text-sm text-gray-600">2000+ Reviews</div>
                </div>
              </div>
            </motion.div>

            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="absolute -top-6 -right-6 bg-green-600 text-white rounded-full p-4 shadow-xl"
            >
              <Mountain className="w-8 h-8" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-20"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86
            82.39-16.72,168.19-17.73,250.45-.39
            C823.78,31,906.67,72,985.66,92.83
            c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35
            A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#F7F3E8"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
