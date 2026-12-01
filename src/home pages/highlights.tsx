
import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Users,
  Headset,
  Network,
} from "lucide-react";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Secure",
    subtitle: "& Transparent",
  },
  {
    icon: Users,
    title: "Global",
    subtitle: "Community",
  },
  {
    icon: Network,
    title: "Network",
    subtitle: "Connections",
  },
  {
    icon: Headset,
    title: "24/7",
    subtitle: "Support",
  },
];

function Highlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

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
        threshold: 0.15,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-gold/30 bg-black/90"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-7 px-6 py-8 sm:grid-cols-4 lg:px-12">
        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group flex items-center justify-center gap-4"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "translateY(0)"
                  : "translateY(40px)",
                transition: `opacity 800ms ease ${index * 180}ms, transform 800ms cubic-bezier(0.16, 1, 0.3, 1) ${index * 180}ms`,
              }}
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/70 bg-gradient-to-br from-gold/30 to-black/80 text-gold shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-gold group-hover:text-black group-hover:shadow-[0_0_35px_rgba(212,175,55,0.6)]">
                <Icon size={30} />
              </div>

              <div className="transition-transform duration-300 group-hover:translate-x-1">
                <p className="text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </p>

                <p className="text-sm text-white sm:text-base">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Highlights;
