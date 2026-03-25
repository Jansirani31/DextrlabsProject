"use client";
import {
  BlockchainIcon,
  DesignIcon,
  GridIcon,
  ProvenDeliveryIcon,
} from "@/utils/icon";
import { motion } from "framer-motion";

const features = [
  {
    title: "Full-Spectrum Engineering",
    description:
      "From traditional web and mobile apps to enterprise platforms, AI integrations, and blockchain systems — we build across every layer of the modern digital stack.",
    icon: <BlockchainIcon className="size-8 text-white" />,
  },
  {
    title: "Design & Product Thinking",
    description:
      "We lead with UX and product strategy before writing a line of code. Every solution is shaped around your users, your business model, and your growth goals.",
    icon: <DesignIcon className="size-8 text-white" />,
  },
  {
    title: "Outcome-Driven Delivery",
    description:
      "Agile execution, transparent communication, and a relentless focus on shipping things that work — on time, on scope, and built to scale from day one.",
    icon: <ProvenDeliveryIcon className="size-8 text-white" />,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

export function FeaturesGrid() {
  return (
    <section className="w-full">
      <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, i) => (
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
            <div className="text-2xl">{feature.icon}</div>
            <h3 className="text-lg 3xl:text-xl font-semibold text-white">
              {feature.title}
            </h3>
            <p className="text-[#A0A0B8] text-sm 3xl:text-base leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
