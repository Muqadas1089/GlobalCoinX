
import { Users, Network, Wallet, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/reveal";

const features = [
  {
    icon: Users,
    number: "01",
    title: "Member Experience",
    description: "A connected member space to manage your profile and explore your account information.",
  },
  {
    icon: Network,
    number: "02",
    title: "Network Visibility",
    description: "Access referral information and view your network connections in one place.",
  },
  {
    icon: Wallet,
    number: "03",
    title: "Wallet Overview",
    description: "Review wallet information and transaction activity through your member dashboard.",
  },
];

function PlatformFeatures() {
  return (
    <section className="relative px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <Reveal direction="left">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              Platform Overview
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-5xl">
              Everything in One
              <span className="block text-[#D4AF37]">Connected Space.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#9A9488]">
              Explore the essential tools available through the GlobalCoinX
              member experience, designed to keep important account
              information organized and accessible.
            </p>

            <Link to="/signup" className="group mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#F1CB7E] hover:text-[#D4AF37]">
              Explore Membership
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
            </Link>
          </div>
        </Reveal>

        <div className="space-y-4">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} direction="right" delay={index * 100}>
                <div className="group flex items-start gap-5 rounded-2xl border border-white/[0.08] bg-[#111111] p-5 transition-all duration-500 hover:translate-x-2 hover:border-[#D4AF37]/35 hover:bg-[#17140E] sm:p-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/[0.07] text-[#D4AF37] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#D4AF37]/15">
                    <Icon size={25} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold tracking-widest text-[#D4AF37]">{item.number}</span>
                      <h3 className="text-base font-bold transition-colors group-hover:text-[#F1CB7E] sm:text-lg">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[#9A9488]">
                      {item.description}
                    </p>
                  </div>

                  <ArrowRight size={18} className="mt-2 shrink-0 text-[#D4AF37]/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#F1CB7E]" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PlatformFeatures;
