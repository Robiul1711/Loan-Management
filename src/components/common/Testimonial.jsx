import React from "react";
import { motion } from "framer-motion";
import { SlideDown, SlideRight, SlideUp } from "@/animation/animation";
import Title from "./Title";
import { ImageProvider } from "./ImageProvider";

// swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import StarRating from "./StarRating";
const Testimonial = () => {
  const axiosPublic = useAxiosPublic();

  const { data: testimonial } = useQuery({
    queryKey: ["tesimonial-section"],
    queryFn: () => axiosPublic.get("/cms/home-page/testimonial-section"),
  });

  return (
    <div className="section-padding-x section-padding-y">
      <div className="text-center">
        <motion.button
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="px-2.5 py-1.5 text-sm font-medium text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
        >
          {testimonial?.data?.data?.section_title}
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32" className="">
            {testimonial?.data?.data?.title}
          </Title>
        </motion.div>
      </div>

      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-12"
      >
        <Swiper
          slidesPerView={3}
          slidesPerGroup={3}
          spaceBetween={12}
          pagination={{ clickable: true }}
          modules={[Pagination]}
          className="mySwiper"
          breakpoints={{
            0: {
              slidesPerView: 1,
              slidesPerGroup: 1,
            },
            768: {
              slidesPerView: 2,
              slidesPerGroup: 2,
            },
            1024: {
              slidesPerView: 3,
              slidesPerGroup: 3,
            },
          }}
        >
          {testimonial?.data?.data?.contents?.map((review, index) => (
            <SwiperSlide key={index}>
              <div className="max-w-lg w-full p-6 border rounded-2xl h-full flex flex-col justify-between">
                <div>
                  {console.log(review.stars)}
                  {/* Dynamic Rating */}

            <StarRating rating={Number(review.stars) || 0} size={22} activeColor="#facc15" inactiveColor="#e5e7eb" />

                  <Title level="title16" className="py-6">
                    {review.tagline}
                  </Title>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h2 className="text-Primary text-[22px] font-semibold">
                      {review.name}
                    </h2>
                    <p className="text-Light">{review.designation}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </div>
  );
};

export default Testimonial;
