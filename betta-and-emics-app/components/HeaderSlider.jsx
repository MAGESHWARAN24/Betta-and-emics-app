import React, { useState, useEffect } from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const HeaderSlider = () =>
{
  const sliderData = [
    {
      id: 1,
      title: "Discover Your Perfect Betta Companion - Vibrant Colors Await!",
      offer: "New Arrivals - Premium Betta Collection",
      buttonText1: "Shop Now",
      buttonText2: "View Gallery",
      imgSrc: "https://images.unsplash.com/photo-1520990816622-f9bc01c2a173?w=500&q=80",
    },
    {
      id: 2,
      title: "Create the Ultimate Betta Paradise - Premium Aquarium Kits!",
      offer: "Complete Setup - Everything Your Betta Needs",
      buttonText1: "Explore Kits",
      buttonText2: "Learn Setup",
      imgSrc: "https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?w=500&q=80",
    },
    {
      id: 3,
      title: "Nourish Your Betta's Beauty - Premium Food & Supplements!",
      offer: "Exclusive Bundle - Save 30% Today",
      buttonText1: "Order Now",
      buttonText2: "Learn More",
      imgSrc: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=500&q=80",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() =>
  {
    const interval = setInterval(() =>
    {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [sliderData.length]);

  const handleSlideChange = (index) =>
  {
    setCurrentSlide(index);
  };

  return (
    <div className="overflow-hidden relative w-full">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
        }}
      >
        {sliderData.map((slide, index) => (
          <div
            key={slide.id}
            className="flex flex-col-reverse md:flex-row items-center justify-between bg-gradient-to-br from-blue-50 to-cyan-50 py-8 md:px-14 px-5 mt-6 rounded-xl min-w-full"
          >
            <div className="md:pl-8 mt-10 md:mt-0">
              <p className="md:text-base text-cyan-600 pb-1 font-medium">{slide.offer}</p>
              <h1 className="max-w-lg md:text-[40px] md:leading-[48px] text-2xl font-semibold text-gray-800">
                {slide.title}
              </h1>
              <div className="flex items-center mt-4 md:mt-6">
                <button className="md:px-10 px-7 md:py-2.5 py-2 bg-cyan-600 hover:bg-cyan-700 transition rounded-full text-white font-medium">
                  {slide.buttonText1}
                </button>
                <button className="group flex items-center gap-2 px-6 py-2.5 font-medium text-gray-700 hover:text-cyan-600 transition">
                  {slide.buttonText2}
                  <Image className="group-hover:translate-x-1 transition" src={assets.arrow_icon} alt="arrow_icon" />
                </button>
              </div>
            </div>
            <div className="flex items-center flex-1 justify-center">
              <Image
                className="md:w-72 w-48 object-contain"
                src={slide.imgSrc}
                alt={`Slide ${index + 1}`}
                width={288}
                height={288}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 mt-8">
        {sliderData.map((_, index) => (
          <div
            key={index}
            onClick={() => handleSlideChange(index)}
            className={`h-2 w-2 rounded-full cursor-pointer transition-all ${currentSlide === index ? "bg-cyan-600 w-8" : "bg-gray-400/40"
              }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default HeaderSlider;