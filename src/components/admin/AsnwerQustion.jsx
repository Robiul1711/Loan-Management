import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideDown, SlideRight, SlideUp } from "@/animation/animation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useFAQHook } from "@/hooks/CMSHooks";

const AsnwerQustion = () => {
  const [openItem, setOpenItem] = useState(null);
  const faqData = [
    {
      question: "Do I need good credit to apply ?",
      answer:
        "We don’t use traditional credit scores. We believe in second chances.",
    },
    {
      question: "What fees will I pay ?",
      answer:
        "We don’t use traditional credit scores. We believe in second chances.",
    },
    {
      question: "What if I’m late on a payment ?",
      answer:
        "We don’t use traditional credit scores. We believe in second chances.",
    },
    {
      question: "Can I pay off early ?",
      answer:
        "We work with startups, SMEs, and large enterprises across industries including tech, finance, healthcare, and more.",
    },
    {
      question: "How long does it take to get approved ?",
      answer:
        "You will pay a flat service fee - which depends on the loan you choose, and a $10 origination fee upon approval.",
    },
  ];

  const { data } = useFAQHook();

  console.log(data);

  return (
    <div className="relative rounded-2xl py-6 px-2 sm:px-6 w-full bg-[#F0F6EE] ">
      <p className="text-lg text-Primary font-bold">Answer your questions</p>
      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-3 md:space-y-5  pt-4"
      >
        {data?.map((item, index) => (
          <Accordion
            key={index}
            type="single"
            collapsible
            value={openItem}
            onValueChange={(val) => setOpenItem(val)}
            className="border border-[#9292924D] w-full  rounded-lg text-Primary"
          >
            <AccordionItem value={`item-${index}`}>
              <AccordionTrigger className="text-[14px] md:text-[18px] pl-4 font-bold cursor-pointer">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="font-light border-t p-3 border-white/40 data-[state=open]:text-white data-[state=open]:bg-[#3F6534]">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ))}
      </motion.div>
    </div>
  );
};

export default AsnwerQustion;
