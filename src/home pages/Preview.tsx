
import { Package, ShieldCheck, Info, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/reveal";

function PackagesPreview() {
  return (
    <section className="relative overflow-hidden bg-[#050505] px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-8 max-w-2xl text-center sm:mb-10 lg:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F1CB7E] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20">
            <Sparkles size={14} />
            Platform Packages
          </span>

          <h2 className="mt-6 text-3xl font-bold text-[#F5F0E6] sm:text-4xl lg:text-5xl">
            Explore Available{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#F1CB7E] to-[#D4AF37] bg-clip-text text-transparent">
              Packages
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#9A9488] sm:text-base">
            Package information will be displayed when officially published
            and available for your account.
          </p>
        </Reveal>

        <Reveal>
          <div className="group relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/25 bg-gradient-to-br from-[#211D12] via-[#111111] to-[#080808] p-7 shadow-[0_20px_80px_rgba(0,0,0,0.4)] transition-all duration-700 hover:-translate-y-2 hover:border-[#D4AF37]/60 hover:shadow-[0_25px_90px_rgba(212,175,55,0.12)] sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[100px] transition-all duration-700 group-hover:bg-[#D4AF37]/20" />

            <div className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F1CB7E]/[0.08] to-transparent transition-all duration-1000 group-hover:left-[150%]" />

            <div className="absolute right-8 top-8 hidden h-24 w-24 rounded-full border border-[#D4AF37]/10 sm:block" />
            <div className="absolute right-12 top-12 hidden h-16 w-16 rounded-full border border-[#D4AF37]/10 sm:block" />

            <div className="relative mx-auto max-w-3xl text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 text-[#F1CB7E] shadow-[0_0_40px_rgba(212,175,55,0.12)] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black group-hover:shadow-[0_0_45px_rgba(212,175,55,0.3)]">
                <Package size={36} strokeWidth={1.5} />
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
                Discover Your Options
              </p>

              <h3 className="mt-4 text-2xl font-bold text-[#F5F0E6] transition-colors duration-300 group-hover:text-[#F1CB7E] sm:text-3xl">
                Package Information
              </h3>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#9A9488] sm:text-base">
                Official package details, eligibility and applicable terms
                will be presented here once published by the platform.
              </p>

              <div className="mx-auto mt-9 flex max-w-2xl flex-col items-start gap-4 rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-r from-[#D4AF37]/[0.10] to-[#D4AF37]/[0.03] p-5 text-left transition-all duration-500 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/[0.08] sm:flex-row sm:items-center sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F1CB7E]">
                  <Info size={22} />
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#F1CB7E]">
                    Important Information
                  </h4>
                  <p className="mt-2 text-xs leading-6 text-[#C4BDAF] sm:text-sm">
                    No package prices, returns or purchase options are being
                    displayed in this frontend preview.
                  </p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-[#B5AC9D] transition-all duration-300 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/[0.06]">
                  <ShieldCheck size={15} className="text-[#D4AF37]" />
                  Official information only
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-[#B5AC9D] transition-all duration-300 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/[0.06]">
                  <Package size={15} className="text-[#D4AF37]" />
                  Package details pending
                </span>
              </div>

              <Link
                to="/signup"
                className="group/btn mt-10 inline-flex items-center gap-3 rounded-xl border border-[#D4AF37]/60 bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] px-7 py-4 text-sm font-bold text-[#080808] shadow-[0_8px_30px_rgba(212,175,55,0.15)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_12px_40px_rgba(212,175,55,0.3)]"
              >
                Create Your Account
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover/btn:translate-x-2"
                />
              </Link>
            </div>

            <div className="absolute bottom-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PackagesPreview;
