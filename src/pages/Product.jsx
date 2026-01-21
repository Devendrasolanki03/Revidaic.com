import { useState } from "react";
import { ShoppingCart, Heart, Star, Truck, Shield } from "lucide-react";
import { useCartStore } from "../store/cartStore";

const Product = () => {
  const { addItem } = useCartStore();

  const products = [
    {
      id: 1,
      name: "Premium Himalayan Shilajit Resin – 20g",
      price: 1999,
      inStock: true,
      image:
        "https://thumbs.dreamstime.com/b/black-shilajit-resin-jar-rocky-terrain-discover-essence-nature-presented-surrounded-breathtaking-mountain-339671835.jpg",
      description:
        "Pure, authentic Shilajit resin sourced from the highest peaks of the Himalayas. Rich in fulvic acid and 85+ trace minerals.",
      features: [
        "100% Pure Himalayan Shilajit",
        "85+ Trace Minerals",
        "High Fulvic Acid Content",
        "Lab Tested & Certified",
        "No Additives or Preservatives",
        "Traditional Processing Methods",
      ],
      benefits: [
        "Boosts energy and stamina",
        "Enhances cognitive function",
        "Supports immune system",
        "Improves physical performance",
        "Promotes healthy aging",
        "Aids in nutrient absorption",
      ],
    },
    {
      id: 2,
      name: "Elite Shilajit Resin – 30g",
      price: 2999,
      inStock: true,
      image:
        "https://maharishiayurvedaindia.com/cdn/shop/articles/shilajit_benefits_for_women_4b69db46-9ab2-4b9f-b4e9-8a602e827eea.jpg?v=1759124541",
      description:
        "Premium grade Shilajit sourced from 16,000+ feet altitude with enhanced fulvic acid content.",
      features: [
        "16,000+ Feet Altitude",
        "High Fulvic Acid",
        "Premium Quality Resin",
        "Lab Tested",
      ],
      benefits: ["Long-lasting energy", "Better stamina", "Improved recovery"],
    },
    {
      id: 3,
      name: "Shilajit Power Pack – 50g",
      price: 4499,
      inStock: false,
      image:
        "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800",
      description:
        "Best value pack for serious wellness enthusiasts. Two-month supply of pure Himalayan energy.",
      features: ["Best Value Pack", "2-Month Supply", "Airtight Storage"],
      benefits: ["Long-term wellness support", "Cost effective"],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 space-y-24">
      {products.map((product) => {
        const [quantity, setQuantity] = useState(1);

        const handleAddToCart = () => {
          addItem({ ...product, quantity });
        };

        return (
          <div
            key={product.id}
            className="grid md:grid-cols-2 gap-12 border-b pb-16"
          >
            {/* IMAGE */}
            <div>
              <div className="bg-gradient-to-br from-green-100 to-amber-100 rounded-2xl aspect-square flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-[70%] object-contain drop-shadow-2xl"
                />
              </div>
            </div>

            {/* DETAILS */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h2>

              {/* RATING */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-gray-600">(2,456 reviews)</span>
              </div>

              <div className="text-4xl font-bold text-green-700 mb-6">
                ₹{product.price}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* QUANTITY */}
              {product.inStock && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 border-2 border-gray-300 rounded-lg font-bold"
                    >
                      -
                    </button>
                    <span className="text-xl font-semibold w-12 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 border-2 border-gray-300 rounded-lg font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* ACTION BUTTONS */}
              <div className="flex gap-4 mb-8">
                {product.inStock ? (
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                ) : (
                  <button
                    disabled
                    className="flex-1 bg-gray-400 text-white py-4 rounded-lg font-semibold cursor-not-allowed"
                  >
                    Out of Stock
                  </button>
                )}

                <button className="w-14 h-14 border-2 border-gray-300 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6" />
                </button>
              </div>

              {/* TRUST BADGES */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 bg-green-50 p-4 rounded-lg">
                  <Truck className="w-6 h-6 text-green-600" />
                  <div>
                    <div className="font-semibold text-sm">Free Shipping</div>
                    <div className="text-xs text-gray-600">Across India</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-green-50 p-4 rounded-lg">
                  <Shield className="w-6 h-6 text-green-600" />
                  <div>
                    <div className="font-semibold text-sm">
                      30-Day Guarantee
                    </div>
                    <div className="text-xs text-gray-600">Money back</div>
                  </div>
                </div>
              </div>

              {/* FEATURES */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-green-600">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* BENEFITS */}
              <div>
                <h3 className="text-xl font-bold mb-4">Health Benefits</h3>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-green-600">•</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Product;
