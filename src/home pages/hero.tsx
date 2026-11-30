
import { useEffect, useRef, useState } from "react";

import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Users,
  Headset,
  ArrowRight,
  Wallet,
  Network,
} from "lucide-react";

import heroImage from "../assets/hero.png";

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

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`transition-all duration-1000 ease-out ${
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-12 scale-[0.97] opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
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
        className="relative flex min-h-[750px] flex-col justify-end overflow-hidden border-b border-gold/40 bg-cover bg-center bg-no-repeat lg:min-h-[850px]"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 items-center px-6 pb-12 pt-20 lg:px-20">
          <div className="max-w-[700px]">

            <Reveal delay={100}>
              <h1 className="text-5xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Build Your Future

                <span className="mt-2 block bg-gradient-to-r from-[#F1CB7E] via-gold to-[#E5B33C] bg-clip-text text-transparent">
                  with GlobalCoinX
                </span>
              </h1>
            </Reveal>

            <Reveal delay={300}>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white sm:text-xl">
                Join a global community and explore a connected
                digital platform for managing your account,
                referral network and wallet information.
              </p>
            </Reveal>

            {/* CTA Buttons */}
            <Reveal delay={500}>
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
            </Reveal>

          </div>
        </div>

        {/* Highlights */}
        <div className="relative z-10 border-t border-gold/40 bg-black/45 backdrop-blur-[2px]">
          <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-7 px-6 py-8 sm:grid-cols-4 lg:px-12">

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 150}>
                  <div className="group flex items-center justify-center gap-4">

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
                </Reveal>
              );
            })}

          </div>
        </div>

      </section>

      {/* Features Section */}
      <section className="relative px-6 py-24 lg:px-12">

        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[100px]" />

        <div className="relative mx-auto max-w-[1400px]">

          {/* Section Heading */}
          <Reveal>
            <div className="mx-auto mb-16 max-w-2xl text-center">

              <p className="text-xs font-bold uppercase tracking-[5px] text-gold">
                Platform Features
              </p>

              <h2 className="mt-6 text-4xl font-bold text-main-text sm:text-5xl">
                Everything in{" "}
                <span className="text-gold">One Place</span>
              </h2>

              <p className="mt-5 leading-8 text-muted">
                A unified platform experience for managing your
                account, exploring your network and viewing
                your activity.
              </p>

            </div>
          </Reveal>

          {/* Feature Cards */}
          <div className="grid gap-7 md:grid-cols-3">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Reveal key={feature.title} delay={index * 180}>
                  <div
                    className="group relative h-full overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-br from-[#1A1A1A] via-[#121212] to-[#080808] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-all duration-500 hover:-translate-y-4 hover:scale-[1.02] hover:border-gold/80 hover:shadow-[0_20px_50px_rgba(212,175,55,0.15)]"
                  >

                    {/* Hover Glow */}
                    <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gold/0 blur-[70px] transition-all duration-700 group-hover:bg-gold/15" />

                    {/* Top Shine */}
                    <div className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-transparent via-[#F1CB7E] to-transparent transition-all duration-700 group-hover:w-full" />

                    <div className="relative z-10">

                      <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold shadow-[0_0_20px_rgba(212,175,55,0.08)] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-gold group-hover:bg-gradient-to-br group-hover:from-[#F1CB7E] group-hover:to-gold group-hover:text-black group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                        <Icon size={29} />
                      </div>

                      <h3 className="text-xl font-semibold text-main-text transition-colors duration-300 group-hover:text-gold">
                        {feature.title}
                      </h3>

                      <p className="mt-4 leading-7 text-muted transition-colors duration-300 group-hover:text-[#D8CDB6]">
                        {feature.description}
                      </p>

                      <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-gold opacity-70 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100">
                        Explore Features
                        <ArrowRight size={16} />
                      </div>

                    </div>

                  </div>
                </Reveal>
              );
            })}

          </div>

        </div>
      </section>


    </main>
  );
}

export default Hero;
