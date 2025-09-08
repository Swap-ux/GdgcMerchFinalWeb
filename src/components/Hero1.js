import React from "react";

function Hero1() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-start items-center px-4 sm:px-6 pt-20 pb-12 bg-white">
      {/* Title */}
      <h1
        className="text-2xl sm:text-3xl md:text-5xl mt-5 md:mt-10 font-semibold text-center leading-tight"
        style={{
          fontFamily: "Prototype, sans-serif",
        }}
      >
        Join Us. Be a part of the story.
      </h1>

      {/* Sub Content */}
      <div className="mt-8 sm:mt-12 md:mt-20 flex flex-col md:flex-row items-center md:justify-between max-w-5xl w-full">
        {/* Left Text */}
        <div className="text-center md:text-left max-w-lg">
          <h2 className="text-xl sm:text-2xl md:text-2xl font-bold">
            We are a family that believes in{" "}
            <span className="text-red-500">passion</span> and{" "}
            <span className="text-green-600">progress</span>. Our merchandise is
            a symbol of who we are.
          </h2>
          <p className="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-md md:text-base">
            At GDGC NIT Campus, we believe in faith, trust, and spirit of
            innovation. Every design carries our story – of learning, building
            and leading together. We are not just a developer community.
          </p>
        </div>

        {/* Right Logo */}
        <div className="mt-6 md:mt-0 md:ml-8 flex justify-center">
          <img
            src="./images/logo.png"
            alt="GDGC Logo"
            className="w-32 sm:w-40 md:w-80"
          />
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 sm:bottom-10 flex flex-col items-center">
        <div className="w-5 h-10 border-2 border-gray-800 rounded-full flex items-start justify-center">
          <div className="w-1.5 h-1.5 bg-gray-800 rounded-full mt-1 animate-bounce"></div>
        </div>
      </div>

      {/* Decorative Dino */}
      <div className="absolute bottom-0 left-0 w-20 sm:w-28 md:w-34">
        <img src="./images/dino.png" alt="dino" className="w-full" />
      </div>
    </section>
  );
}

export default Hero1;
