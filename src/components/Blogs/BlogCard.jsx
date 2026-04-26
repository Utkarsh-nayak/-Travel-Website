import React from "react";

import { Link } from "react-router-dom";

const BlogCard = ({ image ,date,author,title,description}) => {
  return (
    <Link to={`/blogs/${title}`}
    
    onClick={()=>{
        window.scrollTo(0,0);
    }}
    state={{image ,date,author,title,description}}
    
    >
      <div className="p-4 shadow-lg transition-all duration-500 hover:shadow-xl  dark:text-white">
        <div className="overflow-hidden">
          <img
            src={image}
            alt=""
            className="mx-auto h-[250px] w-full object-cover transition-all duration-700 hover:skew-x-2 hover:scale-110"
          />
        </div>
        <div className="flex justify-between pt-2 text-slate-600">
            <p>{date}</p>
            <p>by-{author}</p>
        </div>
         <div className="space-y-2 py-3">
          <h1 className="font-bold line-clamp-1">{title}</h1>
          <p className="text-slate-600 line-clamp-3">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
