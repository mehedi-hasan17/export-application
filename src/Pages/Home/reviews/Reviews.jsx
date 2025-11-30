import React, { use } from "react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ReviewCard from "./ReviewCard";

const Reviews = ({ reviwsPromice }) => {
  const reviews = use(reviwsPromice);

  return (
    <div>
      <div>
        <h1 className="text-4xl text-center my-8 font-bold">Reviews</h1>
        <p className="text-center my-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis,
          ab quia! Eius id impedit accusamus expedita cum corporis quas! Optio
          tenetur possimus labore aliquid quis perferendis inventore, beatae
          voluptas dolore.
        </p>
      </div>
      <Swiper
        loop={true}
        effect={"coverflow"}
        spaceBetween={30}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        coverflowEffect={{
          rotate: 30,
          stretch: "50%",
          depth: 200,
          modifier: 1,
          scale: 0.75,
          slideShadows: true,
        }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper"
      >
        {reviews.map((review) => (
          <SwiperSlide>
            <ReviewCard key={review.id} review={review}></ReviewCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Reviews;
