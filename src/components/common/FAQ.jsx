import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideDown, SlideRight, SlideUp } from "@/animation/animation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Title from "./Title";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const FAQ = () => {
    const axiosPublic = useAxiosPublic();

  const { data: faq } = useQuery({
    queryKey: ["faq-section"],
    queryFn: () => axiosPublic.get("/cms/home-page/faq-section"),
  });
  console.log(faq?.data?.data);
  const [openItem, setOpenItem] = useState(null);

  return (
    <div className="relative section-padding-x bg-[#F0F6EE] section-padding-y">
      <div className="text-center">
        <motion.button
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="px-2.5 py-1 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
        >
       {faq?.data?.data?.section_title}
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32" className="">
            {faq?.data?.data?.title}
          </Title>
        </motion.div>
      </div>
      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-3 md:space-y-5 my-6 pt-6"
      >
   {faq?.data?.data?.contents?.map((item, index) => (
  <Accordion
    key={index}
    type="single"
    collapsible
    value={openItem}
    onValueChange={(val) => setOpenItem(val)}
    className="border border-[#9292924D] w-full  rounded-lg text-Primary"
  >
    <AccordionItem value={`item-${index}`}>
      <AccordionTrigger className="text-[14px] md:text-[22px] pl-4 font-bold cursor-pointer">
        {item.question}
      </AccordionTrigger>
      <AccordionContent className="font-light border-t p-4 border-white/40 data-[state=open]:text-white data-[state=open]:bg-[#3F6534]">
        {item.answer}
      </AccordionContent>
    </AccordionItem>
  </Accordion>
))}

      </motion.div>
    </div>
  );
};

export default FAQ;
