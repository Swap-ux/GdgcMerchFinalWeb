import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination } from "swiper/modules";
import { AppContext } from "../context/AppContext";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

function Hero() {
  const { products, setProducts, addToCollection, collectionItems, isLoading } =
    useContext(AppContext);

  const handleSlideChange = (swiper) => {
    const activeIndex = swiper.activeIndex;
    const updatedProducts = products.map((product, index) => ({
      ...product,
      active: index === activeIndex,
    }));
    setProducts(updatedProducts);
  };

  const handleAddToCollection = (product) => {
    addToCollection(product);
  };

  const isCollected = (productId) =>
    collectionItems.some((item) => item.id === productId);

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl">
        Loading products...
      </div>
    );
  if (!products || products.length === 0)
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl">
        No products found.
      </div>
    );

  const activeProduct = products.find((p) => p.active) || products[0];

  return (
    <section className="relative w-full min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* Background Image with Improved Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out"
        style={{ backgroundImage: `url(${activeProduct.backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between max-w-7xl mx-auto px-6 py-20 md:py-32 h-full min-h-screen text-center md:text-left">
        {/* Text Content */}
        <div className="max-w-2xl mt-16 md:mt-0">
          <span className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-2 block">
            Featured Product
          </span>

          <span className="text-gray-400 text-7xl md:text-8xl font-black opacity-20 block -ml-2 -mt-4">
            {activeProduct.number}
          </span>

          <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-wide mt-2 leading-tight">
            {activeProduct.title}
          </h1>

          <h2 className="text-xl md:text-2xl font-light mt-4 opacity-90">
            {activeProduct.subtitle}
          </h2>

          <p className="mt-6 text-gray-300 text-lg max-w-xl leading-relaxed mx-auto md:mx-0">
            {activeProduct.description}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 mt-10 justify-center md:justify-start flex-wrap">
            <Link
              to={`/product/${activeProduct.id}`}
              className="bg-red-500 hover:bg-red-600 px-6 py-3 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-bold uppercase tracking-wide shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center gap-2 flex-1 min-w-[120px]"
            >
              <span>Shop Now</span>
              <i className="bi bi-arrow-right"></i>
            </Link>

            <button
              onClick={() => handleAddToCollection(activeProduct)}
              className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-2 transition-transform transform hover:scale-110 flex-shrink-0 ${
                isCollected(activeProduct.id)
                  ? "bg-red-500 border-red-500 shadow-lg"
                  : "bg-white/10 border-white/30 hover:bg-white/20"
              }`}
            >
              <i
                className={`bi bi-heart-fill text-lg sm:text-xl ${
                  isCollected(activeProduct.id) ? "text-white" : "text-gray-200"
                }`}
              ></i>
            </button>
          </div>
        </div>
      </div>

      {/* Swiper for background slider */}
      <Swiper
        modules={[EffectFade, Autoplay, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
          el: ".hero-pagination",
          bulletClass: "w-3 h-3 rounded-full bg-white/30 mx-1 cursor-pointer",
          bulletActiveClass: "bg-red-500 w-6 rounded-full",
        }}
        onSlideChange={handleSlideChange}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        {products.map((p) => (
          <SwiperSlide key={p.id}>
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
              style={{ backgroundImage: `url(${p.backgroundImage})` }}
            ></div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Pagination */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="hero-pagination flex justify-center space-x-2"></div>
      </div>
    </section>
  );
}

export default Hero;
