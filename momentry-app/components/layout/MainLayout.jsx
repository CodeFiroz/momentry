"use client";

import {
  BellIcon,
  CalendarIcon,
  FolderIcon,
  HomeIcon,
  SettingsIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

const MainLayout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const currentPath = usePathname();

  const navMenu = [
    {
      label: "Home",
      icon: HomeIcon,
      url: "/",
    },
    {
      label: "Albums",
      icon: FolderIcon,
      url: "/albums",
    },
    {
      label: "Calendar",
      icon: CalendarIcon,
      url: "/calendar",
    },
    {
      label: "Notification",
      icon: BellIcon,
      url: "/notifications",
    },
  ];

  // Animation variants
  const sidebarVariants = {
    initial: { x: -100, opacity: 0 },
    animate: { x: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { x: -100, opacity: 0, transition: { duration: 0.3 } }
  };

  const navItemVariants = {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    hover: { 
      scale: 1.05,
      transition: { duration: 0.2, ease: "easeInOut" }
    },
    tap: { scale: 0.95 }
  };

  const mobileNavVariants = {
    initial: { y: 100, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
    exit: { y: 100, opacity: 0, transition: { duration: 0.2 } }
  };

  const contentVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
  };

  const iconFillAnimation = {
    initial: { scale: 1 },
    animate: { scale: [1, 1.1, 1], transition: { duration: 0.3 } }
  };

  return (
    <div className="w-full min-h-screen bg-theme-bg flex flex-col lg:flex-row items-start">
      {/* Desktop Sidebar */}
      <motion.div
        variants={sidebarVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="w-30 p-5 hidden lg:flex justify-between items-center flex-col h-screen sticky top-0"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href={"/"}>
            <Image
              src={"/logo/logo.png"}
              width={50}
              height={50}
              alt="momentry logo"
              className="cursor-pointer"
            />
          </Link>
        </motion.div>

        <div className="p-1 bg-white rounded-full flex flex-col gap-2 shadow-lg">
          {navMenu.map((nav, idx) => (
            <Tooltip key={idx}>
              <TooltipTrigger>
                <motion.div
                  variants={navItemVariants}
                  initial="initial"
                  animate="animate"
                  whileHover="hover"
                  whileTap="tap"
                  onHoverStart={() => setHoveredNav(nav.label)}
                  onHoverEnd={() => setHoveredNav(null)}
                >
                  <Link
                    href={nav.url}
                    className={`
                      size-13
                      flex flex-col justify-center items-center 
                      rounded-full
                      transition-all duration-200
                      ${currentPath === nav.url 
                        ? "bg-theme-dark text-theme-accent shadow-md" 
                        : "text-theme-dark hover:bg-gray-100"
                      }
                    `}
                  >
                    <motion.div
                      animate={currentPath === nav.url ? "animate" : "initial"}
                      variants={iconFillAnimation}
                    >
                      <nav.icon
                        fill={currentPath === nav.url ? "currentColor" : "none"}
                        size={22}
                      />
                    </motion.div>
                  </Link>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent side={"right"} sideOffset={10}>
                <p>{nav.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        <div className="p-1 bg-white rounded-full flex flex-col gap-2 shadow-lg">
          <Tooltip>
            <TooltipTrigger>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={"/settings"}
                  className={`
                    size-13
                    flex flex-col justify-center items-center 
                    rounded-full
                    text-theme-dark hover:bg-theme-dark hover:text-theme-accent
                    transition-all duration-200
                  `}
                >
                  <SettingsIcon size={22} />
                </Link>
              </motion.div>
            </TooltipTrigger>
            <TooltipContent side={"right"} sideOffset={10}>
              <p>Settings</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger>
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href={"/profile"}>
                  <Image
                    src={"/user/1.jpeg"}
                    alt="user"
                    width={60}
                    height={60}
                    className="object-cover object-center rounded-full size-13 border-2 border-theme-accent cursor-pointer transition-all duration-200 hover:shadow-lg"
                  />
                </Link>
              </motion.div>
            </TooltipTrigger>
            <TooltipContent side={"right"} sideOffset={10}>
              <p>My Profile</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </motion.div>

      {/* Mobile Header */}
      <div className="w-full lg:hidden flex justify-between items-center p-3 sticky top-0 bg-white z-40">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href={"/"}>
            <Image
              src={"/logo/logo.png"}
              width={50}
              height={50}
              alt="momentry logo"
            />
          </Link>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href={"/profile"}>
            <Image
              src={"/user/1.jpeg"}
              alt="user"
              width={60}
              height={60}
              className="object-cover object-center rounded-full size-13 border-2 border-theme-accent cursor-pointer"
            />
          </Link>
        </motion.div>
      </div>

      {/* Mobile Navbar */}
      <AnimatePresence>
        <motion.div
          variants={mobileNavVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="p-1 bg-white rounded-full inline-flex lg:hidden w-fit mx-auto gap-6 fixed z-50 bottom-4 left-1/2 -translate-x-1/2 shadow-lg"
        >
          {navMenu.map((nav, idx) => (
            <Tooltip key={idx}>
              <TooltipTrigger>
                <motion.div
                  variants={navItemVariants}
                  initial="initial"
                  animate="animate"
                  whileHover="hover"
                  whileTap="tap"
                  onHoverStart={() => setHoveredNav(nav.label)}
                  onHoverEnd={() => setHoveredNav(null)}
                >
                  <Link
                    href={nav.url}
                    className={`
                      size-13
                      flex flex-col justify-center items-center 
                      rounded-full
                      transition-all duration-200
                      ${currentPath === nav.url 
                        ? "bg-theme-dark text-theme-accent shadow-md" 
                        : "text-theme-dark hover:bg-gray-100"
                      }
                    `}
                  >
                    <motion.div
                      animate={currentPath === nav.url ? "animate" : "initial"}
                      variants={iconFillAnimation}
                    >
                      <nav.icon
                        fill={currentPath === nav.url ? "currentColor" : "none"}
                        size={22}
                      />
                    </motion.div>
                  </Link>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent side={"top"} sideOffset={10}>
                <p>{nav.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPath}
          variants={contentVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="w-full min-h-screen"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default MainLayout;