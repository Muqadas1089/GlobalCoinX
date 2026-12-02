
import {
  Eye,
  ShieldCheck,
  Info,
  CircleCheck,
} from "lucide-react";
import Reveal from "../components/reveal";

const benefits = [
  {
    icon: Eye,
    title: "Clear Visibility",
    description:
      "Review package information available in the published catalogue.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Experience",
    description:
      "Package information is presented without misleading income or return promises.",
  },
  {
    icon: Info,
    title: "Transparent Details",
    description:
      "Explore the details provided by the platform before making any decisions.",
  },
];

function PackageBenefits() {
  return (
    <section className="relative overflow-hidden bg-[#0B0B0B] px-5 py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-[#D4AF37]/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10 lg:mb-12">
            <span className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37]">
              A CLEARER EXPERIENCE
            </span>

            <h2 className="mt-4 text-3xl font-semibold text-[#F5F0E6] sm:text-4xl">
              Information You Can{" "}
              <span className="text-[#F1CB7E]">Explore</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#9A9488] sm:text-base">
              A simple way to understand the available catalogue and
              the information shared by GlobalCoinX.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <Reveal key={benefit.title}>
                <div className="group h-full rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#181818] to-[#101010] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40 hover:shadow-[0_20px_50px_rgba(212,175,55,0.08)] sm:p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#F1CB7E] transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-[#F5F0E6] transition-colors group-hover:text-[#F1CB7E]">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#9A9488]">
                    {benefit.description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-xs text-[#D4AF37]">
                    <CircleCheck size={15} />
                    <span>Platform information</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PackageBenefits;
