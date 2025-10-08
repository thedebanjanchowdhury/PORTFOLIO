import React, { useState } from "react";
import Container from "../Container";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  const items = [
    {
      title: "About",
      link: "/about",
    },
    {
      title: "Projects",
      link: "/projects",
    },
    {
      title: "Contact",
      link: "/contact",
    },
  ];

  const [hovered, setHovered] = useState(null);
  return (
    <Container className="bg-neutral-100 py-14 md:px-10">
      <nav className="fixed top-0 z-50 mt-4 flex w-[100%] items-center justify-between rounded-full border-2 border-gray-200 bg-white/20 px-6 py-3 shadow-4xl backdrop-blur-md md:w-[80%] lg:w-[70%] xl:w-[60%] 2xl:w-[50%]">
        <img src="/avatar.png" width={75} height={100} alt="avatar" />

        <div className="hover: flex items-center gap-2">
          {items.map((item, idx) => (
            <Link
              key={idx}
              to={item.link}
              className="hover:bg-primary text-primary-foreground rounded-full px-4 py-2 font-bold transition-all duration-200 ease-in-out hover:shadow-xl"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </nav>
    </Container>
  );
};

export default Navbar;
