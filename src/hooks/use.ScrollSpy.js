// src/hooks/useScrollspy.js

import { useState, useEffect } from "react";

export const useScrollspy = (sectionIds, offset = 100) => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      // find current section
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]); // <-- Nama variabel yang lebih jelas
        if (section) {
          // <-- BENAR: Menggunakan 'sectionElement'
          const sectionTop = section.offsetTop; // <-- BENAR
          const sectionHeight = section.offsetHeight; // <-- BENAR

          if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
          ) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    handleScroll(); // initial check

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sectionIds, offset]);

  return activeSection;
};

//Smooth scroll to a section
// Fungsi ini sudah benar, tidak perlu diubah
export const scrollToSection = (sectionId, offset = 80) => {
  const section = document.getElementById(sectionId);
  if (section) {
    const top = section.offsetTop - offset;
    window.scrollTo({
      top,
      behavior: "smooth",
    });
  }
};
