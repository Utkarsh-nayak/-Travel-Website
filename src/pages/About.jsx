import React from "react";
import Location from"../componentsLocation/Location.jsx";

const About = () => {
  return (
    <div className="container pt-14">
      <div className="py-10">
        <h1 className="my-8 border-l-8 border-primary/50 py-2 pl-2 text-3xl font-bold">
          About us
        </h1>
        <p>
         Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius tempore, nulla esse ea atque eaque officia laboriosam iste doloribus labore commodi, nemo maiores blanditiis, dolor quia accusantium nihil voluptas ipsam veritatis facilis praesentium deleniti consequuntur? Nam et voluptatum corrupti sed delectus similique ducimus odit dolor illo, aut eos blanditiis exercitationem animi soluta nihil harum a commodi aliquam error obcaecati. Nobis!
        </p>
        <br/>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente sequi et a quibusdam impedit non soluta accusantium. Fugiat quaerat aliquam perspiciatis nemo obcaecati quos error totam eos, voluptatibus, doloremque minus, dolores eaque itaque. Quasi adipisci, repellendus minima culpa doloremque suscipit!</p>
      </div>
      <Location/>
    </div>
  );
};

export default About;
