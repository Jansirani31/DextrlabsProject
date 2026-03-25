"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "../core/Button/Button";
import { useEffect, useState } from "react";
import { CloseIcon, HamburgerIcon } from "@/utils/icon";
import { motion } from "framer-motion";

const navLinks = [
  { label: "About Us", href: "#about-us", value: "about-us" },
  { label: "Services", href: "#services", value: "services" },
  { label: "Identity", href: "#identity", value: "identity" },
  { label: "Contact Us", href: "#contact-us", value: "contact-us" },
];

const Header = () => {
  const [isMobileNav, setIsMobileNav] = useState(false);
  const handleMobileNav = () => {
    setIsMobileNav((prev) => !prev);
  };
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      let currentSection = "";
      navLinks.forEach(({ value }) => {
        const section = document.getElementById(value);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = value;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Trigger once on load
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header className={`ds-sticky-header ${isMobileNav && "hidden"}`}>
        <div className="ds-header-container">
          <Link href={"/"}>
            <Image
              src={"/ds-logo.svg"}
              width={150}
              height={60}
              alt="logo"
              priority
              className="ds-header-logo"
            />
          </Link>

          <div className="navbar-container">
            <nav className="navbar">
              {navLinks.map((link) => (
                <ul
                  key={link.label}
                  className={`${
                    activeSection === link.value
                      ? "text-white"
                      : "text-gray-400"
                  } hover:text-white`}
                >
                  <a href={link.href}>
                    <li className="nav-items">{link.label}</li>
                  </a>
                </ul>
              ))}

              <span className="online-tag">
                <div className="live-icon-outer">
                  <div className="live-icon-inner"></div>
                </div>
                <p>Online now</p>
              </span>
            </nav>

            <Button
              href={process.env.NEXT_PUBLIC_START_YOUR_PROJECT}
              variant="grey"
              size="sm"
              label={"Start your Project"}
            />
          </div>

          <HamburgerIcon
            onClick={handleMobileNav}
            className={`md:hidden cursor-pointer ${isMobileNav && "hidden"}`}
          />

          <div className="ds-header-decoration" />
        </div>
      </header>

      {isMobileNav && (
        <MobileNav
          handleMobileNav={handleMobileNav}
          navLinks={navLinks}
          activeSection={activeSection}
        />
      )}
    </>
  );
};

export default Header;

const MobileNav = ({ handleMobileNav, navLinks, activeSection }) => {
  const headerVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="mobile-nav-container">
      <div className="logo-container">
        <Link href={"/"}>
          <Image
            src={"/ds-logo.svg"}
            width={150}
            height={60}
            alt="logo"
            className="mobile-header-logo"
          />
        </Link>

        <CloseIcon onClick={handleMobileNav} className="cursor-pointer" />
      </div>

      <motion.nav
        className="mobile-navbar"
        variants={headerVariants}
        initial="hidden"
        animate="visible"
      >
        {navLinks.map((link) => (
          <ul
            key={link.label}
            className={`${
              activeSection === link.value ? "text-white" : "text-gray-400"
            } hover:text-white`}
          >
            <a href={link.href}>
              <li className="mobile-nav-items" onClick={handleMobileNav}>
                {link.label}
              </li>
            </a>
          </ul>
        ))}
      </motion.nav>
      <a href={process.env.NEXT_PUBLIC_START_YOUR_PROJECT}>
        <Button
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          variant="grey"
          size="lg"
          label={"Start your Project"}
          onClick={handleMobileNav}
        />
      </a>
    </div>
  );
};
