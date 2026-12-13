import React from "react";
import {Link} from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import { Navigation} from "swiper/modules";

export const HomeCatSlider = () => {

 const images = [
   { text: "Fashion", image: "./fashion.png" },
   { text: "Electronics", image: "./electronics.png" },
   { text: "Bags", image: "./bags.png" },
   { text: "Footwear", image: "./footwear.png" },
   { text: "Groceries", image: "./groceries.png" },
   { text: "Beauty", image: "./beauty.png" },
   { text: "Wellness", image: "./wellness.png" },
   { text: "Jewellery", image: "./jewellery.png" },
   { text: "Wellness", image: "./wellness.png" },
 ];

  return (
    <div className="homeCatSlider py-8">
      <div className="container mx-auto">
        <Swiper
          slidesPerView={8}
          spaceBetween={10}
          navigation={true}
          modules={[Navigation]}
          // className="mySwiper"
        >
          {images?.map((c,i) => (

          <SwiperSlide key={i}>
            <Link to="/">
              <div className="item py-5 px-3 rounded-md bg-white text-center flex items-center justify-center flex-col">
                {" "}
                <img
                  className="w-24 hover:scale-110 transition-all duration-200"
                  src={c.image}
                  alt="Banner"
                />
                <h1 className="font-base text-md mt-3">{c.text}</h1>
              </div>
            </Link>
          </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
