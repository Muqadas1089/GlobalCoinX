
import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Wallet,
  Network,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Account Security",
    description:
      "Manage your account through a structured digital platform with clear account information.",
  },
  {
    icon: Network,
    title: "Global Network",
    description:
      "Explore your referral connections and keep track of your network activity.",
  },
  {
    icon: Wallet,
    title: "Wallet Overview",
    description:
      "View your available balance and transaction history in one place.",
  },
];

function Features() {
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
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const revealStyle = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(55px)",
    transition: `opacity 900ms ease ${delay}ms, transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-10 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[100px]" />

      <div className="relative mx-auto max-w-[1400px]">
        <div
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 lg:mb-14"
          style={revealStyle(0)}
        >
          <p className="text-xs font-bold uppercase tracking-[5px] text-gold">
            Platform Features
          </p>

          <h2 className="mt-6 text-4xl font-bold text-main-text sm:text-5xl">
            Everything in <span className="text-gold">One Place</span>
          </h2>

          <p className="mt-5 leading-8 text-muted">
            A unified platform experience for managing your
            account, exploring your network and viewing
            your activity.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                style={revealStyle(200 + index * 200)}
                className="h-full"
              >
                <div className="group relative h-full overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-br from-[#1A1A1A] via-[#121212] to-[#080808] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-2 hover:border-gold/70 hover:shadow-[0_20px_50px_rgba(212,175,55,0.16)]">

                  <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gold/0 blur-[70px] transition-all duration-1000 ease-out group-hover:scale-150 group-hover:bg-gold/15" />

                  <div className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-transparent via-[#F1CB7E] to-transparent transition-all duration-1000 ease-in-out group-hover:w-full" />

                  <div className="relative z-10">
                    <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold shadow-[0_0_20px_rgba(212,175,55,0.08)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-6 group-hover:scale-110 group-hover:border-gold group-hover:bg-gradient-to-br group-hover:from-[#F1CB7E] group-hover:to-gold group-hover:text-black group-hover:shadow-[0_0_35px_rgba(212,175,55,0.35)]">
                      <Icon
                        size={29}
                        className="transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </div>

                    <h3 className="text-xl font-semibold text-main-text transition-colors duration-500 group-hover:text-gold">
                      {feature.title}
                    </h3>

                    <p className="mt-4 leading-7 text-muted transition-colors duration-500 group-hover:text-[#D8CDB6]">
                      {feature.description}
                    </p>

                    <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-gold opacity-70 transition-all duration-500 ease-out group-hover:translate-x-2 group-hover:opacity-100">
                      Explore Features
                      <ArrowRight size={16} />
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-0 rounded-2xl border border-[#F1CB7E]/0 transition-colors duration-700 group-hover:border-[#F1CB7E]/20" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;
