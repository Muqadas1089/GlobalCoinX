
import { ArrowUpRight, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/reveal";

function ContactBottom() {
  return (
    <section className="relative overflow-hidden bg-[#050505] px-5 py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D4AF37]/[0.07] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="grid overflow-hidden rounded-[28px] border border-[#D4AF37]/20 bg-[#111111] lg:grid-cols-[1fr_0.8fr]">
            <div className="relative overflow-hidden p-8 sm:p-12 lg:p-16">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#D4AF37]/10" />
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#D4AF37]/10" />

              <div className="relative">
                <div className="flex items-center gap-2 text-[#D4AF37]">
                  <Sparkles size={16} />
                  <span className="text-xs font-bold tracking-[0.2em]">
                    EXPLORE MORE
                  </span>
                </div>

                <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-tight text-[#F5F0E6] sm:text-5xl">
                  Your next step
                  <span className="block text-[#D4AF37]">starts here.</span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-8 text-[#9A9488]">
                  Discover the GlobalCoinX platform, explore its features
                  and find the information that matters to you.
                </p>

                <Link
                  to="/about"
                  className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-[#F1CB7E]"
                >
                  Discover GlobalCoinX
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>

            <div className="relative flex flex-col justify-center gap-7 border-t border-white/10 bg-gradient-to-br from-[#1A170F] to-[#101010] p-8 sm:p-12 lg:border-l lg:border-t-0 lg:p-14">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#F1CB7E]">
                  <Compass size={21} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#F5F0E6]">
                    Explore the Platform
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#9A9488]">
                    Learn about the platform and its available features.
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/10" />

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#F1CB7E]">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#F5F0E6]">
                    Stay Informed
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#9A9488]">
                    Review the relevant information, terms and platform
                    policies before making decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactBottom;
