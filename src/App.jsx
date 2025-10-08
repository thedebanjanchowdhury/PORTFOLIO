import React from "react";
import Home from "./pages/Home";
import { ReactLenis, useLenis } from "lenis/react";

import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

const App = () => {
  const lenis = useLenis((lenis) => {
    autoRaf: true;
  });
  return (
    <div className="text-foreground flex min-h-screen flex-col items-start justify-start bg-neutral-100 dark:bg-neutral-900">
      <ReactLenis root />
      {
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </Router>
      }
    </div>
  );
};

export default App;
