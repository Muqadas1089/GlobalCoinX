
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import heroImage from "../assets/hero.png";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1)"
          : "translateY(65px) scale(0.97)",
        transition: `opacity 1000ms ease ${delay}ms, transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Hero() {
  return (
    <main className="overflow-hidden bg-background">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[680px] flex-col justify-end overflow-hidden border-b border-gold/40 bg-cover bg-center bg-no-repeat lg:min-h-[770px]"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 items-center px-6 pb-12 pt-16 lg:px-20">
          <Reveal>
            <div className="max-w-[700px]">
              <h1 className="text-5xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Build Your Future

                <span className="mt-2 block bg-gradient-to-r from-[#F1CB7E] via-gold to-[#E5B33C] bg-clip-text text-transparent">
                  with GlobalCoinX
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-white sm:text-xl">
                Join a global community and explore a connected
                digital platform for managing your account,
                referral network and wallet information.
              </p>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link
                  to="/signup"
                  className="group inline-flex items-center gap-3 rounded-full border border-[#F1CB7E] bg-gradient-to-r from-[#F1CB7E] via-gold to-[#E5B33C] px-10 py-4 text-lg font-bold text-black shadow-[0_5px_25px_rgba(212,175,55,0.3)] transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-[0_10px_40px_rgba(212,175,55,0.55)]"
                >
                  Get Started

                  <ArrowRight
                    size={20}
                    className="transition-transform duration-300 group-hover:translate-x-2"
                  />
                </Link>

                <Link
                  to="/about"
                  className="rounded-full border-2 border-gold px-10 py-4 text-lg font-semibold text-gold transition-all duration-300 hover:-translate-y-2 hover:bg-gold hover:text-black hover:shadow-[0_8px_30px_rgba(212,175,55,0.3)]"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default Hero;
