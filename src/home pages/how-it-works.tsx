
import { useEffect, useRef, useState } from "react";
import {
  UserPlus,
  Link2,
  LayoutDashboard,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Join the GlobalCoinX community by creating your account with your basic information.",
  },
  {
    number: "02",
    icon: Link2,
    title: "Connect With Community",
    description:
      "Use your referral link to invite people and build meaningful connections within the network.",
  },
  {
    number: "03",
    icon: LayoutDashboard,
    title: "Explore Your Dashboard",
    description:
      "Access your dashboard to view your profile, team information, referrals and available account features.",
  },
];

function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-16 lg:py-16 xl:py-20"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-px w-[75%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent max-md:hidden" />

      <div className="relative mx-auto max-w-7xl">
        <div
          className={`mx-auto mb-10 max-w-2xl text-center transition-all duration-1000 sm:mb-12 lg:mb-16 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F1CB7E] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20">
            <ShieldCheck size={15} />
            Simple Process
          </span>

          <h2 className="mt-6 text-3xl font-bold text-[#F5F0E6] sm:text-4xl lg:text-5xl">
            Everything Starts With{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#F1CB7E] to-[#D4AF37] bg-clip-text text-transparent">
              One Step
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#9A9488] sm:text-base">
            Discover how GlobalCoinX brings your account, community and
            platform experience together in a few simple steps.
          </p>
        </div>

        <div className="relative grid gap-7 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                style={{ transitionDelay: `${index * 180}ms` }}
                className={`group relative rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#1C1A14] via-[#111111] to-[#080808] p-7 transition-all duration-700 ease-out hover:-translate-y-3 hover:scale-[1.02] hover:border-[#D4AF37]/70 hover:shadow-[0_20px_60px_rgba(212,175,55,0.15)] ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                }`}
              >
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                  <div className="absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F1CB7E]/10 to-transparent transition-all duration-1000 group-hover:left-[150%]" />
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#D4AF37]/10 blur-3xl transition-all duration-500 group-hover:bg-[#D4AF37]/25" />
                </div>

                <div className="relative flex items-center justify-between">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.08)] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                    <Icon
                      size={29}
                      strokeWidth={1.7}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <span className="text-5xl font-bold tracking-tight text-[#D4AF37]/20 transition-all duration-500 group-hover:scale-110 group-hover:text-[#D4AF37]/70">
                    {step.number}
                  </span>
                </div>

                <div className="relative">
                  <h3 className="mt-9 text-xl font-semibold text-[#F5F0E6] transition-colors duration-300 group-hover:text-[#F1CB7E]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#9A9488] transition-colors duration-300 group-hover:text-[#C4BBAA]">
                    {step.description}
                  </p>

                  <div className="mt-9 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                      Step {step.number}
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 text-[#D4AF37] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black">
                      <ArrowRight size={17} />
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-8 right-8 h-[2px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-transparent via-[#F1CB7E] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
