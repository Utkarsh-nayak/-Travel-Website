import myVideo from "../assets/videos/nature.mp4";
import BannerImg from "../components/BannerImg/BannerImg";
import Hero from "../components/Hero/Hero";
import Places from "../components/Places/Places";
import cover from "../assets/cover.avif";
import Blogs from "./Blogs";
import Banner from "../components/Banner/Banner";
import Testimonial from "../components/Testimonial/Testimonial.jsx";
import Banner2 from "../../src/assets/Banner2.avif"

const Home = () => {
  return (
    <>
      <div>
        <div className="relative h-[700px]">
          <video
            autoPlay
            loop
            muted
            className="absolute right-0 top-0 h-[700px] w-full object-cover z-[-1]"
          >
            <source src={myVideo} type="video/mp4" />
          </video>
          <Hero />
        </div>
        <Places />
        <BannerImg img={cover} />
        <Blogs />
        <Banner />
        <BannerImg img={Banner2} />
        <Testimonial />
      </div>
    </>
  );
};

export default Home;
