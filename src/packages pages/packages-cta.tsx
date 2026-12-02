
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/reveal";

function PackagesCTA() {
  return (
    <section className="relative overflow-hidden bg-[#050505] px-5 py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-80 w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/30 bg-gradient-to-br from-[#1B1810] via-[#11100D] to-[#090909] px-7 py-12 text-center shadow-[0_20px_80px_rgba(0,0,0,0.45)] sm:px-14 sm:py-14 lg:py-16">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-[#D4AF37]/10" />
            <div className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full border border-[#D4AF37]/10" />

            <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E]">
              <Sparkles size={26} />
            </div>

            <h2 className="relative mx-auto mt-7 max-w-2xl text-3xl font-semibold leading-tight text-[#F5F0E6] sm:text-5xl">
              Discover the{" "}
              <span className="text-[#F1CB7E]">GlobalCoinX</span>{" "}
              Experience
            </h2>

            <p className="relative mx-auto mt-6 max-w-xl text-sm leading-7 text-[#9A9488] sm:text-base">
              Explore the platform, learn about its features and access
              your member experience.
            </p>

            <div className="relative mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/signup"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] px-7 py-4 text-sm font-semibold text-black transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(212,175,55,0.25)]"
              >
                Create Account
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 px-7 py-4 text-sm font-medium text-[#F1CB7E] transition duration-300 hover:-translate-y-1 hover:bg-[#D4AF37]/10"
              >
                About GlobalCoinX
              </Link>
            </div>

            <div className="relative mx-auto mt-10 flex max-w-lg items-start justify-center gap-2 text-left">
              <ShieldCheck className="mt-0.5 shrink-0 text-[#D4AF37]" size={16} />
              <p className="text-xs leading-6 text-[#9A9488]">
                Package ordering and payment processing are currently
                unavailable. No income or investment returns are guaranteed.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PackagesCTA;
