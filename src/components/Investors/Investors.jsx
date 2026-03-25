"use client";

import { GlobalIcon } from "@/utils/icon";
import Image from "next/image";
import { Chip } from "../ui/Chip/Chip";
import { motion } from "framer-motion";
import { animateFadeYVariants } from "@/utils/animate";

export default function Investors() {
  const logoItems = [
    {
      id: 1,
      label: "Academy",
      image: "/partners/academy.png",
    },
    {
      id: 2,
      label: "Allegianz solution",
      image: "/partners/allegianz.png",
    },
    {
      id: 3,
      label: "Ijan",
      image: "/partners/ijan.png",
    },
    {
      id: 4,
      label: "Irregular",
      image: "/partners/irregular.png",
    },
    {
      id: 5,
      label: "Lubnaa",
      image: "/partners/lubnaa.png",
    },
    {
      id: 6,
      label: "Megalodon",
      image: "/partners/Megalodon.png",
    },
    {
      id: 7,
      label: "Mystic",
      image: "/partners/mystic.png",
    },
    {
      id: 8,
      label: "Score11",
      image: "/partners/score11.png",
    },
    {
      id: 9,
      label: "Sri balakshetralaya",
      image: "/partners/sri-balakshetralaya.png",
    },
    {
      id: 10,
      label: "Zodax",
      image: "/partners/zodax.png",
    },
    {
      id: 11,
      label: "Zodar",
      image: "/partners/zodor-logo.png",
    },
  ];

  const statCards = [
    {
      id: 1,
      title: "OUR CLIENTS",
      subtitle: "FROM 2023",
      value: "10+",
      from: "left",
      accent: "from-orange-500/60 to-transparent",
      valueColor: "orange",
      icon: "/img/svg/calendar-icon.svg",
    },
    {
      id: 2,
      title: "PROJECTS DELIVERED",
      subtitle: "IN LAST 2 YEARS",
      value: "50+",
      from: "right",
      accent: "from-indigo-500/50 to-transparent",
      valueColor: "lavender",
      icon: "/img/svg/thunder-icon.svg",
    },
    {
      id: 3,
      title: "SOLUTIONS ACROSS",
      subtitle: "GLOBALLY",
      value: "Full Stack",
      tail: "Digital Partner",
      tailClassName: "grayFade-sub",
      from: "left",
      accent: "from-slate-400/30 to-transparent",
      valueColor: "grayFade",
      icon: "/img/svg/global-icon.svg",
    },
  ];

  return (
    <section id="investors" className="dx-investors">
      <div className="dx-investors-container ">
        <div className="dx-investors-titles">
          <Chip text="Our Clients" />
          <motion.h2
            variants={animateFadeYVariants()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Trusted by <span className="dt-secondary-text">Visionaries</span>
          </motion.h2>
          <motion.p
            variants={animateFadeYVariants()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            We partner with leaders and enterprises who trust us to deliver
            secure, scalable solutions. Our clients share a common goal driving
            lasting innovation.
          </motion.p>
        </div>

        {/* Logos rail */}
        <motion.div
          variants={animateFadeYVariants()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="dx-investor-logos-rail"
        >
          <div className="dx-investor-logos-rail-container">
            <div className="marquee py-10">
              {[...logoItems, ...logoItems].map((item) => (
                <div key={`${item.id}`} className="logos-rail-item">
                  <div className={"w-28 h-12 relative"}>
                    <Image
                      src={item.image}
                      alt={item.label}
                      quality={75}
                      fill
                      loading="lazy"
                      className={"object-contain object-center"}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="dt-Stats-container">
          {statCards.map((card, i) => (
            <motion.div
              variants={animateFadeYVariants({ delay: i * 0.2 })}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              key={card.id}
              className="dt-Stats-card group"
            >
              <div className="dt-Stats-card-wrapper">
                <div
                  className={`gradient-box ${card.valueColor} group-hover:-translate-y-10`}
                />
                <div className="dt-Stats-header">
                  <p>{card.title}</p>
                  <div className="dt-Stats-icon-box">
                    <p className="dt-Stats-subtitle">{card.subtitle}</p>
                    <div className="icon">
                      <Image
                        src={card.icon}
                        alt="icon"
                        height={14}
                        width={14}
                        quality={75}
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
                <div className="dt-Stats-valueWrapper">
                  <p className={`dt-Stats-value ${card.valueColor}`}>
                    {card.value}
                  </p>
                  {card.tail ? (
                    <p className={`dt-Stats-tail ${card.tailClassName}`}>
                      {card.tail}
                    </p>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
