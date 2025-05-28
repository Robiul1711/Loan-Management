import { ChevronLeft } from "lucide-react";
import React from "react";
import { Link, ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import { ImageProvider } from "../common/ImageProvider";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import { Facebook, Insta, Linked, Twitter, YouTube } from "../common/icon";

const BlogDetails = () => {
  return (
    <>
      <div className="section-padding-x section-padding-y">
        <ScrollRestoration />
        <Link to={"/resources"}>
          <motion.div
            variants={SlideDown(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <ChevronLeft className="text-[#7E7E7E]" />
            <p className="text-[#7E7E7E]">Blog Details</p>
          </motion.div>
        </Link>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="my-8 flex items-center gap-3 font-medium text-Primary"
        >
          <p className="bg-[#F0F6EE] px-2 py-1.5 rounded-xl">Category</p>
          <p>5 min read</p>
        </motion.div>

        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title48" className="!text-Primary mb-8">
            Budget better on a tight income{" "}
          </Title>
        </motion.div>

        <motion.img
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="my-4 rounded-lg"
          src={ImageProvider.blogdetails1}
          alt=""
        />

        <div className="flex flex-col md:flex-row justify-between gap-3  my-6">
          <motion.div
            variants={SlideRight(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-12"
          >
            <div>
              <p className="text-[#7E7E7E] mb-1">Written by</p>
              <p className="text-[#424242] text-[18px]">Cameron Williamson</p>
            </div>
            <div>
              <p className="text-[#7E7E7E] mb-1">Published on</p>
              <p className="text-[#424242] text-[18px]">22 January 2026</p>
            </div>
          </motion.div>
          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-x-4"
          >
            <Facebook />
            <Insta />
            <Twitter />
            <Linked />
            <YouTube />
          </motion.div>
        </div>

        {/* introduction */}
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title className="text-[22px] md:text-[32px] font-semibold text-Primary mt-4 md:mt-24">
            Introduction
          </Title>
        </motion.div>

        <motion.p
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-[#7E7E7E] py-4"
        >
          Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam
          suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis
          montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere
          vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien
          varius id.
        </motion.p>
        <motion.p
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-[#7E7E7E] pb-4"
        >
          Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat
          mollis at volutpat lectus velit, sed auctor. Porttitor fames arcu quis
          fusce augue enim. Quis at habitant diam at. Suscipit tristique risus,
          at donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet
          sodales id est ac volutpat.
        </motion.p>

        <motion.img
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-lg my-4"
          src={ImageProvider.blogdetails2}
          alt="image"
        />
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-center gap-4 text-[#424242]"
        >
          <div className="w-[2px] h-6 bg-[#565656]"></div>
          <p className="">Stable Income Patterns </p>
        </motion.div>
        <motion.p
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-[#1FB4FF] font-medium my-3 pt-6"
        >
          Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla
          odio nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis
          mi bibendum diam. Tempor integer aliquam in vitae malesuada fringilla.
        </motion.p>
        <motion.p
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-[#7E7E7E] pb-4"
        >
          Elit nisi in eleifend sed nisi. Pulvinar at orci, proin imperdiet
          commodo consectetur convallis risus. Sed condimentum enim dignissim
          adipiscing faucibus consequat, urna. Viverra purus et erat auctor
          aliquam. Risus, volutpat vulputate posuere purus sit congue convallis
          aliquet. Arcu id augue ut feugiat donec porttitor neque. Mauris, neque
          ultricies eu vestibulum, bibendum quam lorem id. Dolor lacus, eget
          nunc lectus in tellus, pharetra, porttitor.
        </motion.p>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-center gap-4"
        >
          <div className="w-[2px] h-8 bg-[#1FB4FF]"></div>
          <p className="font-medium text-[#1FB4FF]">
            "Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim
            mauris id. Non pellentesque congue eget consectetur turpis. Sapien,
            dictum molestie sem tempor. Diam elit, orci, tincidunt aenean
            tempus."{" "}
          </p>
        </motion.div>
        <motion.p
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className=" my-3 pt-6 text-[#7E7E7E]"
        >
          Tristique odio senectus nam posuere ornare leo metus, ultricies.
          Blandit duis ultricies vulputate morbi feugiat cras placerat elit.
          Aliquam tellus lorem sed ac. Montes, sed mattis pellentesque suscipit
          accumsan. Cursus viverra aenean magna risus elementum faucibus
          molestie pellentesque. Arcu ultricies sed mauris vestibulum.
        </motion.p>

        {/* Conclusion */}
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title className="text-[22px] md:text-[32px] font-semibold text-Primary mt-4 md:mt-24">
            Conclusion
          </Title>
        </motion.div>
        <motion.p
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className=" my-4 text-[#7E7E7E]"
        >
          Morbi sed imperdiet in ipsum, adipiscing elit dui lectus. Tellus id
          scelerisque est ultricies ultricies. Duis est sit sed leo nisl,
          blandit elit sagittis. Quisque tristique consequat quam sed. Nisl at
          scelerisque amet nulla purus habitasse.
        </motion.p>
        <motion.p
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className=" my-4 text-[#7E7E7E]"
        >
          Nunc sed faucibus bibendum feugiat sed interdum. Ipsum egestas
          condimentum mi massa. In tincidunt pharetra consectetur sed duis
          facilisis metus. Etiam egestas in nec sed et. Quis lobortis at sit
          dictum eget nibh tortor commodo cursus.
        </motion.p>
        <motion.p
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className=" my-3 text-[#7E7E7E]"
        >
          Odio felis sagittis, morbi feugiat tortor vitae feugiat fusce aliquet.
          Nam elementum urna nisi aliquet erat dolor enim. Ornare id morbi eget
          ipsum. Aliquam senectus neque ut id eget consectetur dictum. Donec
          posuere pharetra odio consequat scelerisque et, nunc tortor. Nulla
          adipiscing erat a erat. Condimentum lorem posuere gravida enim posuere
          cursus diam.
        </motion.p>
      </div>
      {/* related blog card  */}
      <div className="bg-[#F0F6EE] section-padding-x section-padding-y">
        <div className="text-center">
          <motion.button
            variants={SlideDown(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
          >
            Blogs
          </motion.button>

          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
          >
            {" "}
            <Title level="title32" className="!text-[#1F3C37]">
              Related posts
            </Title>
          </motion.div>
        </div>
        <motion.div
          variants={SlideUp(0.2)}
          initial="initial"
          whileInView={"animate"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4 my-6"
        >
          <div className="border border-[#9292924D] rounded-xl p-8 shadow-md hover:shadow-lg transition-all duration-300 ">
            <img src={ImageProvider.blog1} alt="image" />
            <Title level="title24" className="mt-3 py-4 !text-Primary">
              Budget better on a tight income
            </Title>
            <Title level="title16">
              Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam
              condimentum turpis a...
            </Title>
            <Link to={"/blog-details"}>
              <button className="font-semibold underline mt-10 text-Secondary cursor-pointer">
                Learn More
              </button>
            </Link>
          </div>

          <div className="border border-[#9292924D] rounded-xl p-8 shadow-md hover:shadow-lg transition-all duration-300">
            <img src={ImageProvider.blog2} alt="image" />
            <Title level="title24" className="mt-3 py-4 !text-Primary">
              Understand small-dollar loans
            </Title>
            <Title level="title16">
              Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam
              condimentum turpis a...
            </Title>
            <Link to={"/blog-details"}>
              <button className="font-semibold underline mt-10 text-Secondary cursor-pointer">
                Learn More
              </button>
            </Link>
          </div>

          <div className="border border-[#9292924D] rounded-xl p-8 shadow-md hover:shadow-lg transition-all duration-300">
            <img src={ImageProvider.blog3} alt="image" />
            <Title level="title24" className="mt-3 py-4 !text-Primary">
              Avoid payday traps
            </Title>
            <Title level="title16">
              Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam
              condimentum turpis a...
            </Title>
            <Link to={"/blog-details"}>
              <button className="font-semibold underline mt-10 text-Secondary cursor-pointer">
                Learn More
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default BlogDetails;
