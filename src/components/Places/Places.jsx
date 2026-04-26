import boat from "../../assets/places/boat.jpg";
import hiking from "../../assets/places/hiking.jpg";
import safariDubai from "../../assets/places/safariDubai.webp";

import beach from "../../assets/places/maldives.jpg";
import wild from "../../assets/places/wild2.webp";
import cityFrance from "../../assets/places/france.jpg";
import PlacesCard from "./PlacesCard";
const PlacesData = [
  {
    img: boat,
    title: "Boat Tour",
    location: "USA",
    description: "Enjoy a relaxing boat ride with scenic views.",
    price: 100,
    type: "Cultural Relax",
  },
  {
    img: hiking,
    title: "Mountain Hiking",
    location: "Switzerland",
    description: "Explore beautiful mountains and fresh air.",
    price: 250,
    type: "Adventure",
  },
  {
    img: safariDubai,
    title: "Desert Safari",
    location: "Dubai",
    description: "Experience thrilling rides in the desert.",
    price: 180,
    type: "Adventure",
  },
  {
    img: cityFrance,
    title: "City Tour",
    location: "France",
    description: "Discover famous landmarks and culture.",
    price: 150,
    type: "Cultural",
  },
  {
    img: beach,
    title: "Beach Vacation",
    location: "Maldives",
    description: "Relax on white sandy beaches with clear water.",
    price: 400,
    type: "Relax",
  },
  {
    img: wild,
    title: "Wildlife Safari",
    location: "Africa",
    description: "See wild animals in their natural habitat.",
    price: 300,
    type: "Nature",
  },
];

const Places = () => {
  return (
    <div className="bg-gray-50 py-10 ">
      <div className="container">
        <h1 className="my-8 border-l-8 border-primary/50 py-2 pl-2 text-3xl font-bold">
          Best Places to visit
        </h1>
        <div className="px-4 sm:px-6 md:px-10 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {PlacesData.map((item, index) => (
              <PlacesCard key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Places;
