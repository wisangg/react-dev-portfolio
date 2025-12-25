import React from "react";
import {
  Github,
  Linkedin,
  Twitter,
  Dribbble,
  Mail,
  MapPin,
  Heart,
} from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS, NAV_LINKS } from "../../utils/constants";
import { scrollToSection } from "../../hooks/use.ScrollSpy";
import FadeIn from "../animations/FadeIn";

const Footer = () => {
  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    dribbble: Dribbble,
  };

  // Fungsi untuk membuka Google Maps dengan lokasi
  const openLocationInMaps = () => {
    if (PERSONAL_INFO.locationLink) {
      window.open(PERSONAL_INFO.locationLink, "_blank", "noopener,noreferrer");
    } else {
      // Fallback: buka Google Maps dengan query lokasi
      const query = encodeURIComponent(PERSONAL_INFO.location);
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${query}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  return (
    <footer className="relative bg-black overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <FadeIn delay={0}>
            <div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-primary/80 via-primary to-primary/80 bg-clip-text text-transparent mb-4">
                {PERSONAL_INFO.name.split(" ")[0]}
              </h3>
              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                {PERSONAL_INFO.tagline}
              </p>

              <div className="space-y-3">
                {/* Email - Sudah benar */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="group flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/30 transition-all duration-300 cursor-pointer"
                >
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-white/80 group-hover:text-white transition-colors">
                    {PERSONAL_INFO.email}
                  </span>
                </a>

                {/* Location - PERBAIKAN DI SINI */}
                <button
                  onClick={openLocationInMaps}
                  className="group flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/30 transition-all duration-300 w-full text-left cursor-pointer"
                >
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-white/80 group-hover:text-white transition-colors">
                    {PERSONAL_INFO.location}
                  </span>
                  {/* Tambahkan indikator bahwa ini bisa diklik */}
                  <span className="ml-auto text-xs text-primary/60 group-hover:text-primary transition-colors">
                    View on map
                  </span>
                </button>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div>
              <h4 className="text-xl font-semibold text-white mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-white/60 hover:text-primary hover:translate-x-2 transition-all duration-300 flex items-center gap-2 group w-full text-left"
                    >
                      <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div>
              <h4 className="text-xl font-semibold text-white mb-6">
                Connect With Me
              </h4>
              <p className="text-white/60 mb-6">
                Feel free to reach out for collaborations or just a friendly
                hello
              </p>
              <div className="flex flex-wrap gap-4">
                {Object.entries(SOCIAL_LINKS).map(([platform, url]) => {
                  const Icon = socialIcons[platform];

                  if (!Icon || !url) return null;

                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/30 hover:scale-110 transition-all duration-300 group"
                      title={
                        platform.charAt(0).toUpperCase() + platform.slice(1)
                      }
                    >
                      <Icon className="w-6 h-6 text-white/70 group-hover:text-primary transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={300}>
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/60 text-sm text-center md:text-left">
                © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights
                reserved.
              </p>
              <p className="text-white/60 text-sm flex items-center justify-center gap-1">
                Built with{" "}
                <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />{" "}
                using React & Tailwind CSS.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
};

export default Footer;
