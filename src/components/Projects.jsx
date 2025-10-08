import React from "react";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <div className="py-14">
      <p>
        Love to build full-stack apps and{" "}
        <motion.span
          whileHover={{ scale: 1.05, color: "#22c55e" }}  
          className="font-bold"
        >
          AI-powered solutions
        </motion.span>
      </p>
    </div>
  );
};

export default Projects;
