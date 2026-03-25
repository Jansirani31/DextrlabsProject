"use client";
import { motion } from "framer-motion";
import SectionHeader from "@/components/services/ServicesHeader";
import Button from "@/components/core/Button/Button";
import { RightArrowIcon } from "@/utils/icon";
import AnimatedBackground from "@/components/ui/AnimatedBackground";

const engagementModels = [
  {
    
    heading: "Build Your Product",
    body: "You have an idea or a roadmap. We become your full end-to-end technology partner — from product design and development through QA, deployment, and ongoing iteration. For startups and businesses launching new digital products.",
  },
  {
    
    heading: "Extend Your Team",
    body: "You have an internal team but need specialized depth — frontend engineers, backend architects, AI specialists, blockchain developers, or product designers. We embed cleanly and deliver without friction.",
  },
  {
  
    heading: "Consult & Transform",
    body: "You're an organization that needs to modernize — new technology stack, AI adoption, platform migration, or a full digital transformation. We run structured discovery and hand you a clear, actionable roadmap.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const HowWeEngage = () => {
  return (
    <section
      id="how-we-engage"
      className="md:py-12 screen-width py-4 flex justify-center items-center relative overflow-hidden"
    >
      <AnimatedBackground />
      <div className="relative z-10 w-full mx-auto py-4 md:py-20">
        <SectionHeader
          chipText={"HOW WE WORK"}
          titleText={"How We Work "}
          titleColorText={"With You"}
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-[#A0A0B8] text-sm md:text-base leading-relaxed text-center max-w-2xl mx-auto mb-10 md:mb-14 px-4"
        >
          Every engagement is different. We adapt to what you actually need - not what fits a standard agency model.
        </motion.p>
        <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {engagementModels.map((model, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              style={{ boxShadow: "inset 0px 0px 16px 5px #0036B41F" }}
              className="rounded-2xl overflow-clip bg-[#03031E] place-content-start relative p-6 3xl:p-9 shadow-md hover:shadow-xl transition-shadow grid gap-4 cursor-default"
            >
              <div className="w-full h-0.5 absolute top-0 opacity-80 bg-top-blue-gradient" />
              <h3 className="text-lg 3xl:text-xl font-semibold text-white">
                {model.heading}
              </h3>
              <p className="text-[#A0A0B8] text-sm 3xl:text-base leading-relaxed">
                {model.body}
              </p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center mt-10 md:mt-14"
        >
          <Button
            href={process.env.NEXT_PUBLIC_START_YOUR_PROJECT}
            label="Start your Project"
            size="lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HowWeEngage;
