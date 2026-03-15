import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";

export default function ImageCarousel() {
  const images = [img1, img2, img3, img4, img5, img6, img7];

  return (
    <div
      className="carousel-wrapper pb-5 pt-5"
      style={{
        width: "100%",
        height: "400px",
        padding: "20px 0",
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        loop={true}
        freeMode={true}
        allowTouchMove={false}
        speed={8000} 
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div
              style={{
                height: "350px",
                borderRadius: "0px",
                backgroundImage: `url(${img})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                transition: "transform 0.4s ease",
              }}
              className="carousel-image"
            ></div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
