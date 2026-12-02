
import { ShieldCheck, Eye, Users, Gem } from "lucide-react";
import Reveal from "../components/reveal";

const values = [
  {
    icon: ShieldCheck,
    title: "Trust & Security",
    description: "We emphasize account protection and responsible access to platform features.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear information helps members understand platform features and account activity.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We provide tools that help members explore their connections and referral networks.",
  },
  {
    icon: Gem,
    title: "Responsibility",
    description: "We encourage informed participation and awareness of platform terms and requirements.",
  },
];

function CoreValues() {
  return (
    <section className="relative border-y border-white/[0.06] bg-[#0B0B0B] px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 lg:mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              What Guides Us
            </span>
            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
              Our Core <span className="text-[#D4AF37]">Values</span>
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#9A9488]">
              The values behind the experience we aim to provide.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 90}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121212] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40 hover:bg-[#17140E] hover:shadow-[0_15px_40px_rgba(212,175,55,0.07)]">
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] transition-all duration-500 group-hover:w-full" />

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/[0.07] text-[#D4AF37] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37]/15">
                    <Icon size={27} strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-7 text-lg font-bold transition-colors group-hover:text-[#F1CB7E]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#9A9488]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CoreValues;
