"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AOSProvider({ children }) {
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration in ms
      easing: "ease-in-out",
      once: true, // run animation only once
      mirror: false, // don’t animate again on scroll back
    });
  }, []);

  return <>{children}</>;
}
