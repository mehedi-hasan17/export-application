import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
const Banner1 = "https://i.postimg.cc/1zcGThYR/banner1.png";
const Banner2 = "https://i.postimg.cc/9fWRD41Y/banner2.png";
const Banner3 = "https://i.postimg.cc/jSTQhSZL/banner3.png";


const Banner = () => {
  return (
   <div className="rounded-2xl">
      <Carousel autoPlay={true} infiniteLoop={true}>
      <div>
        <img src={Banner1} />
      </div>
      <div>
        <img src={Banner2} />
      </div>
      <div>
        <img src={Banner3} />
      </div>
    </Carousel>
   </div>
  );
};

export default Banner;
