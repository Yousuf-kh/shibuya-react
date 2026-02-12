import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

import { FreeMode, Autoplay } from "swiper/modules";

const Slider = () => {
  return (
    <div>
      <Swiper
        slidesPerView={0.65}
        spaceBetween={5}
        centeredSlides={true}
        modules={[FreeMode, Autoplay]}
        className="mySwiper"
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        speed={25000}
        loop={true}
        allowTouchMove={false}
      >
        <SwiperSlide>
          <img src="https://shibuya-bay.vercel.app/carousel-1.png" alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://shibuya-bay.vercel.app/carousel-1.png" alt="" />
        </SwiperSlide>
      </Swiper>
      {/*  */}
      <div className="py-1"></div>
      <Swiper
        slidesPerView={0.65}
        spaceBetween={5}
        centeredSlides={true}
        modules={[FreeMode, Autoplay]}
        className="mySwiper"
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
           reverseDirection: true,
        }}
        speed={25000}
        loop={true}
        allowTouchMove={false}
      >
        <SwiperSlide>
          <img src="https://shibuya-bay.vercel.app/carousel-2.png" alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://shibuya-bay.vercel.app/carousel-2.png" alt="" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;
