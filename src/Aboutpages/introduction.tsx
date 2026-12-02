
import { Globe2, CheckCircle2 } from "lucide-react";
import Reveal from "../components/reveal";

function Introduction() {
  return (
    <section className="relative border-y border-white/[0.06] bg-[#0B0B0B] px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal direction="left">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/20 bg-gradient-to-br from-[#1D190F] to-[#0B0B0B] p-8 sm:p-12">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-[80px]" />
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E]">
                <Globe2 size={34} />
              </div>

              <p className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                A Connected Platform
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                One Platform.
                <span className="block text-[#D4AF37]">Connected Possibilities.</span>
              </h3>

              <div className="mt-8 h-px w-full bg-gradient-to-r from-[#D4AF37]/50 to-transparent" />

              <p className="mt-6 text-sm leading-8 text-[#9A9488]">
                Designed to make essential member information easier to
                access, understand and manage.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              Who We Are
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              More Than a Platform,
              <span className="block text-[#D4AF37]">A Connected Experience.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#9A9488]">
              GlobalCoinX brings important member tools into a single
              digital environment. From profile management to referral
              visibility and wallet information, the platform is organized
              around accessibility and a clear member experience.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#9A9488]">
              Our focus is to provide members with accessible information,
              organized tools and a platform experience that encourages
              responsible and informed participation.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-[#F1CB7E]">
              <CheckCircle2 size={19} />
              Built Around Member Accessibility
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Introduction;
