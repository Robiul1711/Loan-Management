import React from "react";
import Title from "./Title";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight, SlideUp } from "@/animation/animation";

const TextDetails = () => {
  return (
    <>
      <hr />
      <div className="section-padding-x section-padding-y">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-2"
        >
          <Title level="title16">
            Lorem ipsum dolor sit amet consectetur. Orci amet blandit nunc amet
            quam sit. In faucibus ullamcorper dis venenatis scelerisque
            placerat. Nulla in consequat orci laoreet. Nisl consectetur amet
            amet et ac. Nisl vitae accumsan etiam morbi augue egestas orci
            molestie tempor. Amet augue blandit aliquam pellentesque mauris
            eleifend neque odio molestie. In congue eget massa pretium consequat
            ipsum adipiscing sed. Pharetra semper id quam nisl. Vitae egestas
            habitant sapien aenean.
          </Title>
        </motion.div>

        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-2"
        >
          <Title level="title16" className="my-6">
            Velit congue duis bibendum vel lacus vivamus. Massa aenean lectus{" "}
            <span className="text-Primary font-medium">
              lacus curabitur adipiscing. Ac enim in enim vel.
            </span>{" "}
            Nisl eget sed facilisis urna quam sit. Velit et urna at bibendum
            fringilla. Feugiat mattis cras quis placerat ullamcorper id
            ultricies. Non nunc habitasse viverra a fermentum tellus viverra.
            Nullam vitae interdum arcu ultrices. Pellentesque et commodo sed non
            placerat lobortis quam amet lorem. Tortor libero eget enim ornare
            viverra odio a.
          </Title>
        </motion.div>

        <hr className="my-12" />
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-4 my-6"
        >
          <motion.span
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="w-[20px] text-Light flex justify-end"
          >
            1<span className="pl-1">.</span>
          </motion.span>
          <Title level="title16">
            Lorem ipsum dolor sit amet consectetur. Orci amet blandit nunc amet
            quam sit. In faucibus ullamcorper dis venenatis scelerisque
            placerat. Nulla in consequat orci laoreet. Nisl consectetur amet
            amet et ac. Nisl vitae accumsan etiam morbi augue egestas orci
            molestie tempor. Amet augue blandit aliquam pellentesque mauris
            eleifend neque odio molestie.
          </Title>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-4 my-6"
        >
          <motion.span
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="w-[20px] text-Light flex justify-end"
          >
            2<span className="pl-1">.</span>
          </motion.span>
          <Title level="title16">
            {" "}
            Velit congue duis bibendum vel lacus vivamus. Massa aenean lectus
            lacus curabitur adipiscing. Ac enim in enim vel. Nisl eget sed
            facilisis urna quam sit. Velit et urna at bibendum fringilla.
            Feugiat mattis cras quis placerat ullamcorper id ultricies. Non nunc
            habitasse viverra a fermentum tellus viverra.{" "}
            <span className="text-Primary font-medium">
              {" "}
              Nullam vitae interdum arcu ultrices
            </span>
            . Pellentesque et commodo sed non placerat lobortis quam amet lorem.
            Tortor libero eget enim ornare viverra odio a.
          </Title>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-4 my-6"
        >
          <motion.span
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="w-[20px] text-Light flex justify-end"
          >
            3<span className="pl-1">.</span>
          </motion.span>
          <Title level="title16">
            {" "}
            Lorem ipsum dolor sit amet consectetur. Orci amet blandit nunc amet
            quam sit. In faucibus ullamcorper dis venenatis scelerisque
            placerat. Nulla in consequat orci laoreet. Nisl consectetur amet
            amet et ac. Nisl vitae accumsan etiam morbi augue egestas orci
            molestie tempor.
          </Title>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-4 my-6"
        >
          <motion.span
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="w-[20px] text-Light flex justify-end"
          >
            4<span className="pl-1">.</span>
          </motion.span>
          <Title level="title16">
            {" "}
            Amet augue blandit aliquam pellentesque mauris eleifend neque odio
            molestie. In congue eget massa pretium consequat ipsum adipiscing
            sed. Pharetra semper id quam nisl. Vitae egestas habitant sapien
            aenean. Velit congue duis bibendum vel lacus vivamus.{" "}
            <span className="text-Primary font-medium">
              Massa aenean lectus lacus curabitur adipiscing
            </span>
            . Ac enim in enim vel. Nisl eget sed facilisis urna quam sit.
          </Title>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-4 my-6"
        >
          <motion.span
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="w-[20px] text-Light flex justify-end"
          >
            5<span className="pl-1">.</span>
          </motion.span>
          <Title level="title16">
            {" "}
            Velit et urna at bibendum fringilla. Feugiat mattis cras quis
            placerat ullamcorper id ultricies. Non nunc habitasse viverra a
            fermentum tellus viverra. Nullam vitae interdum arcu ultrices.
            Pellentesque et commodo sed non placerat lobortis quam amet lorem.
            Tortor libero eget enim ornare viverra odio a.
          </Title>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-4 my-6"
        >
          <motion.span
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            className="w-[20px] text-Light flex justify-end"
          >
            6<span className="pl-1">.</span>
          </motion.span>
          <Title level="title16">
            {" "}
            Lorem ipsum dolor sit amet consectetur. Orci amet blandit nunc amet
            quam sit. In faucibus ullamcorper dis venenatis scelerisque
            placerat. Nulla in consequat orci laoreet. Nisl consectetur amet
            amet et ac. Nisl vitae accumsan etiam morbi augue egestas orci
            molestie tempor.
          </Title>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-4 my-6"
        >
          <motion.span
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="w-[20px] text-Light flex justify-end"
          >
            7<span className="pl-1">.</span>
          </motion.span>
          <Title level="title16">
            {" "}
            Amet augue blandit aliquam pellentesque mauris eleifend neque odio
            molestie. In congue eget massa pretium consequat ipsum adipiscing
            sed. Pharetra semper id quam nisl. Vitae egestas habitant sapien
            aenean. Velit congue duis bibendum vel lacus vivamus. Massa aenean
            lectus lacus curabitur adipiscing.
          </Title>
        </motion.div>

        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-2"
        >
          <Title level="title16" className="my-6">
            Lorem ipsum dolor sit amet consectetur. Orci amet blandit nunc amet
            quam sit. In faucibus ullamcorper dis venenatis scelerisque
            placerat. Nulla in consequat orci laoreet. Nisl consectetur amet
            amet et ac. Nisl vitae accumsan etiam morbi augue egestas orci
            molestie tempor. Amet augue blandit aliquam pellentesque mauris
            eleifend neque odio molestie. In congue eget massa pretium consequat
            ipsum adipiscing sed. Pharetra semper id quam nisl. Vitae egestas
            habitant sapien aenean.
          </Title>
        </motion.div>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-2"
        >
          <Title level="title16" className="my-6">
            Velit congue duis bibendum vel lacus vivamus. Massa aenean lectus
            lacus curabitur adipiscing. Ac enim in enim vel. Nisl eget sed
            facilisis urna quam sit. Velit et urna at bibendum fringilla.
            Feugiat mattis cras quis placerat ullamcorper id ultricies. Non nunc
            habitasse viverra a fermentum tellus viverra. Nullam vitae interdum
            arcu ultrices. Pellentesque et commodo sed non placerat lobortis
            quam amet lorem. Tortor libero eget enim ornare viverra odio a.
          </Title>
        </motion.div>
      </div>
    </>
  );
};

export default TextDetails;
