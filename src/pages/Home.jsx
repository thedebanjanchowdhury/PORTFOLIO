import Container from "@/components/Container";
import Navbar from "@/components/Navbar";
import React from "react";
import { motion } from "framer-motion";
import Projects from "@/components/Projects";

const Home = () => {
  return (
    <div className="w-full">
      <Navbar />
      <Container className="mt-10 min-h-screen p-4 md:p-10">
        <h1 className="font-[Gambarino-Regular] text-2xl font-bold tracking-tight md:text-4xl">
          Hello There!👋🏻, I'm{" "}
          <motion.span
            whileHover={{ scale: 1.07, color: "#22c55e" }}
            transition={{ type: "spring", stiffness: 300 }}
            className="inline-block cursor-pointer"
          >
            Debanjan Chowdhury
          </motion.span>
        </h1>
        <p className="text-primary-foreground/60 max-w-lg pt-6 text-sm md:text-base">
          I'm a developer, trying to run and test things on my own, currently
          building AI agents and full stack applications.
        </p>

        <Projects />
      </Container>
    </div>
  );
};

export default Home;
