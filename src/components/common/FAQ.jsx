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

const FAQ = () => {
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
          FAQ’s
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32" className="">
            answer your questions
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
        {faqData.map((item, index) => (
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
