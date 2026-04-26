import React from "react";
import BlogCard from "./BlogCard.jsx";
import Img1 from "../../assets/places/tajmahel.jpg"
import Img2 from "../../assets/places/water.jpg"
import Img3 from "../../assets/places/boat1.webp"

const BlogsData = [
  {
    id: 1,
    image: Img1,
    title: "The 10 best places to visit in India",
    description:
      "India is a land of incredible diversity, offering a perfect blend of culture, history, and natural beauty. From the snow-covered peaks of the Himalayas to the golden sands of Rajasthan, every destination has its own charm. You can explore ancient temples, majestic forts, and iconic landmarks that reflect a rich heritage. The bustling cities showcase modern life, while peaceful villages offer simplicity and tradition. India is also famous for its diverse cuisine, with every region serving unique flavors and dishes. Vibrant festivals, colorful markets, and warm hospitality make every journey memorable. Whether you are seeking adventure, spirituality, or relaxation, India has something for everyone. From backwaters in Kerala to the streets of Delhi and the beauty of Goa, traveling across India is an unforgettable experience filled with stories, emotions, and endless discoveries.",
    author: "john Doe",
    date: "April,2022",
  },
  { 
    id: 2,
    image: Img2,
    title: "Top 10 beautiful beaches in the world",
    description:
      "Beaches around the world offer breathtaking views, crystal-clear waters, and relaxing vibes. From the white sands of Maldives to the vibrant shores of Bali, each destination provides a unique experience. You can enjoy water sports, sunbathe under the warm sun, or simply listen to the soothing sound of waves. Exotic marine life, beachside cafes, and stunning sunsets make these places truly magical. Whether you seek adventure or peace, beaches are perfect for unwinding and creating unforgettable memories with friends and family while exploring the beauty of nature.",
    author: "John Doe",
    date: "May, 2022",
  },
  {
    id: 3,
    image: Img3,
    title: "10 must-visit mountains for adventure lovers",
    description:
      "Mountains are a paradise for adventure seekers and nature lovers. From trekking in the Himalayas to exploring the Alps, each mountain destination offers thrilling experiences and scenic beauty. Fresh air, snow-covered peaks, and peaceful surroundings create a perfect escape from busy city life. You can enjoy hiking, camping, and breathtaking views from the top. These destinations not only test your strength but also refresh your mind and soul. Mountains provide a sense of achievement, peace, and connection with nature that stays with you forever.",
    author: "John Doe",
    date: "June, 2022",
  },
];

const BlogsComp = () => {
  return (
    <div>
      <div data-aos="fade-up" className="container">
        <h1 className="my-8 border-l-8 border-primary/50 py-2 pl-2 text-3xl font-bold">
          Our Latest Blogs
        </h1>
        <div className=" grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {BlogsData.map((item, index) => (
            <BlogCard key={index} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogsComp;
