import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const BannerImg = ({ img }) => {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const bgImage = {
    backgroundImage: `url(${img})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "400px",
  };

  return (
    <div
      data-aos="zoom-in"
      data-aos-offset="200"
      className="h-[400px] w-full"
      style={bgImage}
    ></div>
  );
};

export default BannerImg;
