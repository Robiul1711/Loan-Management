import React from "react";
import { motion } from "framer-motion";
import { SlideDown, SlideRight, SlideUp } from "@/animation/animation";
import Title from "./Title";
import { Star } from "./icon";
import { ImageProvider } from "./ImageProvider";

// swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
const reviews = [
  {
    img: ImageProvider.man1,
    name: "Wade Warren",
    text: `Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam condimentum turpis a. Sit donec nibh in commodo varius. Turpis tristique augue urna quam in eget id pellentesque. Pulvinar urna eu risus arcu egestas auctor eget sit risus.`,
    position: "Position, Company name",
  },
  {
    img: ImageProvider.man2,
    name: "Cameron Williamson",
    text: `Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam condimentum turpis a. Sit donec nibh in commodo varius. Turpis tristique augue urna quam in eget id pellentesque. Pulvinar urna eu risus arcu egestas auctor eget sit risus.`,
    position: "Position, Company name",
  },
  {
    img: ImageProvider.man3,
    name: "Kristin Watson",
    text: `Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam condimentum turpis a. Sit donec nibh in commodo varius. Turpis tristique augue urna quam in eget id pellentesque. Pulvinar urna eu risus arcu egestas auctor eget sit risus.`,
    position: "Position, Company name",
  },
  {
    img: ImageProvider.man3,
    name: "Esther Howard",
    text: `Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam condimentum turpis a. Sit donec nibh in commodo varius. Turpis tristique augue urna quam in eget id pellentesque. Pulvinar urna eu risus arcu egestas auctor eget sit risus.`,
    position: "Position, Company name",
  },
  {
    img: ImageProvider.man2,
    name: "Jerome Bell",
    text: `Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam condimentum turpis a. Sit donec nibh in commodo varius. Turpis tristique augue urna quam in eget id pellentesque. Pulvinar urna eu risus arcu egestas auctor eget sit risus.`,
    position: "Position, Company name",
  },
  {
    img: ImageProvider.man1,
    name: "Leslie Alexander",
    text: `Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam condimentum turpis a. Sit donec nibh in commodo varius. Turpis tristique augue urna quam in eget id pellentesque. Pulvinar urna eu risus arcu egestas auctor eget sit risus.`,
    position: "Position, Company name",
  },
  {
    img: ImageProvider.man2,
    name: "Cameron Williamson",
    text: `Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam condimentum turpis a. Sit donec nibh in commodo varius. Turpis tristique augue urna quam in eget id pellentesque. Pulvinar urna eu risus arcu egestas auctor eget sit risus.`,
    position: "Position, Company name",
  },
  {
    img: ImageProvider.man3,
    name: "Kristin Watson",
    text: `Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam condimentum turpis a. Sit donec nibh in commodo varius. Turpis tristique augue urna quam in eget id pellentesque. Pulvinar urna eu risus arcu egestas auctor eget sit risus.`,
    position: "Position, Company name",
  },
  {
    img: ImageProvider.man1,
    name: "Esther Howard",
    text: `Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam condimentum turpis a. Sit donec nibh in commodo varius. Turpis tristique augue urna quam in eget id pellentesque. Pulvinar urna eu risus arcu egestas auctor eget sit risus.`,
    position: "Position, Company name",
  },
];

const Testimonial = () => {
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
          Testimonials
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32" className="">
            What our customers say about uss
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
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <div className="max-w-lg w-full p-6 border rounded-2xl h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 py-2">
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                  </div>

                  <Title level="title16" className="py-6">
                    {review.text}
                  </Title>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <img src={review.img} alt="image" />
                  <div>
                    <h2 className="text-Primary text-[22px] font-semibold">
                      {review.name}
                    </h2>
                    <p className="text-Light">{review.position}</p>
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
