import React from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SlickSlider from "react-slick";
const Slider = SlickSlider.default ? SlickSlider.default : SlickSlider;

const TestimonialData = [
  {
    id: 1,
    name: "Samuel",
    text: "Amazing experience! Everything was perfectly organized and smooth.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Aarav",
    text: "Loved the trip! Hotels and travel services were top-notch.",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 3,
    name: "Priya",
    text: "Best travel service ever. Highly recommended for hassle-free journeys.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];
const Testimonial = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="py-10">
      <div className="container">
        {/* header section  */}
        <div className="text-center mb-20 max-w-[400px] mx-auto">
          <p className="text-sm bg-clip-text text-transparent bg-linear-to-r from-primary to bg-secondary">
            Testimonial
          </p>
          <h1 className="text-3xl font-bold">Testimonial</h1>
          <p className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga eum
            saepe amet recusandae voluptates, aliquid veritatis numquam minima
            nobis? Repudiandae, provident. Eos fugiat asperiores exercitationem
            adipisci reiciendis maiores totam voluptas?
          </p>
        </div>
        {/* testimonial section  */}
        <Slider {...settings}>
          {TestimonialData.map(({ id, name, text, img }) => {
            return (
              <div
                className="bg-white my-6 p-6 rounded-xl shadow-lg text-center"
                key={id}
              >
                <div className="flex flex-col justify-center items-center gap-4 text-center shadow-lg p-4 mx-4 rounded-xl bg-primary/10 relative">
                  <img
                    src={img}
                    alt=""
                    className="rounded-full block mx-auto"
                  />
                  <h1 className="font-bold text-xl">{name}</h1>
                  <p className="text-gray-500 text-sm ">{text}</p>
                  <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">,,</p>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonial;
