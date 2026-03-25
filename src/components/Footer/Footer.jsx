"use client";
import { socialLinks } from "@/constants/constants";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const colVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();
  return (
    <motion.section
      className="footer-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <div className="footer-row">
        <motion.div
          className="footer-col"
          custom={0}
          variants={colVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Image src={"/images/footer-dx-icon.png"} width={1000} height={1000} alt="footer-icon" className="footer-icon" loading="lazy" quality={75} />
          <p>Building digital products, platforms, and business solutions — for every stage and every industry.</p>
        </motion.div>

        <motion.div
          className="footer-col md:items-center"
          custom={1}
          variants={colVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p>Company</p>
          <ul>
            <li><a href="#about-us">About Us</a></li>
            <li><a href="#identity">Identity</a></li>
          </ul>
        </motion.div>

        <motion.div
          className="footer-col md:items-center"
          custom={2}
          variants={colVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p>Resources</p>
          <ul>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact-us">Contact Us</a></li>
          </ul>
        </motion.div>
      </div>

      <motion.hr
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{ transformOrigin: "left" }}
      />

      <motion.div
        className="media-section"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <p>© {year} Dextr labs, Inc. All rights reserved.</p>
        <div className="social-media-icons">
          {socialLinks.map(({ src, alt, url }, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 + idx * 0.08 }}
              whileHover={{ scale: 1.15 }}
            >
              <Link href={url} target="_blank" rel="noopener noreferrer">
                <div className="icon-circle">
                  <Image src={src} alt={alt} width={100} height={100} className="social-icons" loading="lazy" quality={75} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Footer;
