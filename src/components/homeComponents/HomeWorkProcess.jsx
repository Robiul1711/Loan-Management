// import React from "react";
// import Title from "../common/Title";
// import { ImageProvider } from "../common/ImageProvider";
// import { motion } from "framer-motion";
// import { SlideDown, SlideLeft, SlideRight } from "@/animation/animation";

// const HomeWorkProcess = () => {
//   return (
//     <div className="section-padding-x section-padding-y">
//       <div className="text-center">
//         <motion.button
//           variants={SlideDown(0.2)}
//           initial="initial"
//           whileInView={"animate"}
//           viewport={{ once: true, amount: 0.2 }}
//           className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
//         >
//           Work Process
//         </motion.button>

//         <motion.div
//           variants={SlideLeft(0.2)}
//           initial="initial"
//           whileInView={"animate"}
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           {" "}
//           <Title level="title32" className="!text-[#1F3C37]">
//             If approved, our rates do not change
//           </Title>
//         </motion.div>
//       </div>

//       <div className="section-padding-x mt-6 md:mt-18 space-y-4">
//         <div className="flex flex-col md:flex-row justify-between items-center gap-5">
//           <motion.img
//             variants={SlideRight(0.2)}
//             initial="initial"
//             whileInView={"animate"}
//             viewport={{ once: true, amount: 0.2 }}
//             className="w-full md:w-[38%]"
//             src={ImageProvider.check}
//             alt="image"
//           />
//           <motion.div
//             variants={SlideLeft(0.2)}
//             initial="initial"
//             whileInView={"animate"}
//             viewport={{ once: true, amount: 0.2 }}
//             className="w-full md:w-[50%] relative mt-6 md:mt-0"
//           >
//             <motion.h3
//               variants={SlideDown(0.2)}
//               initial="initial"
//               whileInView={"animate"}
//               viewport={{ once: true, amount: 0.2 }}
//               className="text-Primary text-[32px] font-semibold"
//             >
//               Check your rate
//             </motion.h3>
//             <Title level="title16" className="mt-3 w-full md:w-[90%]">
//               Select which loan fits your needs. Our loan summary helps you
//               understand our flat fees and loan repayment terms.
//             </Title>
//             <div className="absolute -top-7 -left-14">
//               <img src={ImageProvider.one} alt="image" />
//             </div>
//           </motion.div>
//         </div>
//         <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-5">
//           <motion.div
//             variants={SlideRight(0.2)}
//             initial="initial"
//             whileInView={"animate"}
//             viewport={{ once: true, amount: 0.2 }}
//             className="w-full md:w-[50%] relative mt-6 md:mt-0"
//           >
//             <motion.h3
//               variants={SlideDown(0.2)}
//               initial="initial"
//               whileInView={"animate"}
//               viewport={{ once: true, amount: 0.2 }}
//               className="text-Primary text-[32px] font-semibold"
//             >
//               Verify your information
//             </motion.h3>
//             <Title level="title16" className="mt-3 w-full md:w-[90%]">
//               After calculating your loan, simply complete a quick and secure
//               online application by providing basic personal and financial
//               information such as your name, address, and income. Reviewing your
//               application will help you decide if this loan will meet your needs
//               before commiting.
//             </Title>
//             <div className="absolute -top-7 -left-14">
//               <img src={ImageProvider.two} alt="image" />
//             </div>
//           </motion.div>
//           <motion.img
//             variants={SlideLeft(0.2)}
//             initial="initial"
//             whileInView={"animate"}
//             viewport={{ once: true, amount: 0.2 }}
//             className="w-full md:w-[38%]"
//             src={ImageProvider.verify}
//             alt="image"
//           />
//         </div>
//         <div className="flex flex-col md:flex-row justify-between items-center gap-5">
//           <motion.img
//             variants={SlideRight(0.2)}
//             initial="initial"
//             whileInView={"animate"}
//             viewport={{ once: true, amount: 0.2 }}
//             className="w-full md:w-[38%]"
//             src={ImageProvider.wallet}
//             alt="image"
//           />
//           <motion.div
//             variants={SlideLeft(0.2)}
//             initial="initial"
//             whileInView={"animate"}
//             viewport={{ once: true, amount: 0.2 }}
//             className="w-full md:w-[50%] relative mt-6 md:mt-0"
//           >
//             <motion.h3
//               variants={SlideDown(0.2)}
//               initial="initial"
//               whileInView={"animate"}
//               viewport={{ once: true, amount: 0.2 }}
//               className="text-Primary text-[32px] font-semibold"
//             >
//               Get your money
//             </motion.h3>
//             <Title level="title16" className="mt-3 w-full md:w-[90%]">
//               Once your loan application is submitted, our underwriting team
//               will carefully review your information within 72 hours to
//               determine your eligibility. You will receive an email notification
//               with the status of your application as soon as the review is
//               complete. If your application is approved, the funds will be
//               disbursed directly to your designated account within 1–2 business
//               days from the date of approval, allowing you to access your loan
//               quickly and conveniently.
//             </Title>
//             <div className="absolute -top-7 -left-14">
//               <img src={ImageProvider.three} alt="image" />
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomeWorkProcess;
import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { SlideDown, SlideLeft, SlideRight } from "@/animation/animation";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const HomeWorkProcess = () => {
  const axiosPublic = useAxiosPublic();

  const { data: workProcessSection } = useQuery({
    queryKey: ["work-process-section"],
    queryFn: () => axiosPublic.get("/cms/home-page/work-process-section"),
  });

  const sectionData = workProcessSection?.data?.data;

  if (!sectionData) return null;

  return (
    <div className="section-padding-x section-padding-y">
      {/* Section Header */}
      <div className="text-center">
        <motion.button
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
        >
          {sectionData.section_title}
        </motion.button>

        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32" className="!text-[#1F3C37]">
            {sectionData.title}
          </Title>
        </motion.div>
      </div>

      {/* Work Process Steps */}
      <div className="section-padding-x mt-6 md:mt-18 space-y-4">
        {sectionData.contents.map((step, index) => {
          const isEven = index % 2 === 1; // alternate layout

          return (
            <div
              key={step.id}
              className={`flex flex-col ${
                isEven ? "md:flex-row-reverse" : "md:flex-row"
              } justify-between items-center gap-5`}
            >
              <motion.img
                variants={SlideRight(0.2)}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.2 }}
                className="w-full md:w-[38%]"
                src={step.image}
                alt={step.title}
              />

              <motion.div
                variants={SlideLeft(0.2)}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.2 }}
                className="w-full md:w-[50%] relative mt-6 md:mt-0"
              >
                <motion.h3
                  variants={SlideDown(0.2)}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true, amount: 0.2 }}
                  className="text-Primary text-[32px] font-semibold"
                >
                  {step.title}
                </motion.h3>
                <Title level="title16" className="mt-3 w-full md:w-[90%]">
                  {step.description}
                </Title>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomeWorkProcess;
