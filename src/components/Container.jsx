import React from "react";
import { cn } from "@/lib/utils";

const Container = ({ children, className }) => {
  return (
    <div
      className={cn(
        "mx-auto max-w-4xl w-full   dark:bg-black",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Container;
