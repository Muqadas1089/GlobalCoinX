import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Layers3,
  ShieldCheck,
} from "lucide-react";
import Reveal from "../components/reveal";

function PackagesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#050505] px-5 pb-12 pt-4 sm:pb-14 sm:pt-8 lg:pb-16">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-[550px] w-[550px] rounded-full bg-[#D4AF37]/[0.07] blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#D4AF37]/[0.04] blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(212,175,55,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.12)_1px,transparent_1px)] [background-size:75px_75px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Top line */}
        <Reveal>
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
              <span className="text-[10px] font-semibold tracking-[0.3em] text-[#F1CB7E]">
                GLOBALCOINX / PACKAGES
              </span>
            </div>

            <span className="hidden text-[10px] tracking-[0.2em] text-[#777064] sm:block">
              EXPLORE WHAT'S AVAILABLE
            </span>
          </div>
        </Reveal>

        {/* Main editorial layout */}
        <div className="relative grid items-center gap-6 py-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-5 lg:py-8">
          <Reveal>
            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/[0.06] px-4 py-2">
                <Sparkles size={13} className="text-[#F1CB7E]" />
                <span className="text-[10px] tracking-[0.2em] text-[#F1CB7E]">
                  THE COLLECTION
                </span>
              </div>

              <h1 className="text-[clamp(3.8rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-[#F5F0E6]">
                More Than
                <br />
                <span className="font-serif font-normal italic text-[#D4AF37]">
                  A Package.
                </span>
                <br />
                <span className="text-[#F5F0E6]">A Choice.</span>
              </h1>

              <div className="mt-9 flex max-w-xl gap-5">
                <div className="mt-1 h-14 w-[2px] shrink-0 bg-gradient-to-b from-[#F1CB7E] to-transparent" />
                <p className="text-sm leading-8 text-[#9A9488] sm:text-base">
                  Explore the GlobalCoinX package catalogue. Discover
                  published package details and review the information
                  available through the platform.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#available-packages"
                  className="group inline-flex items-center gap-4 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-semibold text-[#080808] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F1CB7E] hover:shadow-[0_10px_35px_rgba(212,175,55,0.2)]"
                >
                  View Catalogue
                  <ArrowDown
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-y-1"
                  />
                </a>

                <span className="text-xs text-[#777064]">
                  Browse published information
                </span>
              </div>
            </div>
          </Reveal>

          {/* Distinctive visual composition */}
          <Reveal>
            <div className="relative mx-auto h-[390px] w-full max-w-[490px] sm:h-[470px]">
              {/* Main angled artwork */}
              <div className="absolute right-[8%] top-[5%] h-[85%] w-[72%] rotate-[9deg] overflow-hidden rounded-[2rem] border border-[#D4AF37]/30 bg-gradient-to-br from-[#302715] via-[#17140E] to-[#090909] shadow-[0_30px_90px_rgba(0,0,0,0.65)] transition-all duration-700 hover:rotate-0 hover:scale-[1.03]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(212,175,55,0.2),transparent_55%)]" />
                <div className="absolute inset-4 rounded-[1.5rem] border border-[#D4AF37]/15" />

                <div className="absolute left-8 top-8">
                  <span className="text-[10px] tracking-[0.3em] text-[#F1CB7E]">
                    GLOBALCOINX
                  </span>
                  <div className="mt-2 h-px w-12 bg-[#D4AF37]" />
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-gradient-to-br from-[#D4AF37]/20 to-transparent shadow-[inset_0_0_45px_rgba(212,175,55,0.12)]">
                    <div className="absolute inset-5 rounded-full border border-dashed border-[#F1CB7E]/30 animate-[spin_35s_linear_infinite]" />
                    <div className="absolute inset-10 rounded-full border border-[#D4AF37]/30" />
                    <span className="font-serif text-[110px] italic text-[#F1CB7E] drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                      G
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-9 left-8 right-8">
                  <div className="mb-3 h-px bg-gradient-to-r from-[#D4AF37]/60 to-transparent" />
                  <p className="text-[10px] tracking-[0.28em] text-[#F1CB7E]">
                    PACKAGE COLLECTION
                  </p>
                  <p className="mt-2 font-serif text-2xl italic text-[#F5F0E6]">
                    Explore the possibilities.
                  </p>
                </div>
              </div>

              {/* Gold decorative slab */}
              <div className="absolute bottom-[8%] left-[1%] z-10 h-28 w-36 -rotate-12 rounded-2xl border border-[#F1CB7E]/40 bg-gradient-to-br from-[#F1CB7E] via-[#B58B2E] to-[#594116] shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition duration-500 hover:-rotate-6 hover:scale-110 sm:h-36 sm:w-44">
                <div className="absolute inset-2 rounded-xl border border-black/20" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-[#1A1306]">
                  <Layers3 size={26} />
                  <span className="mt-3 text-[9px] font-bold tracking-[0.2em]">
                    THE CATALOGUE
                  </span>
                </div>
              </div>

              {/* Small information panel */}
              <div className="absolute right-0 top-[8%] z-20 rounded-xl border border-white/10 bg-[#151515]/95 p-4 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-[#D4AF37]/40">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#D4AF37]" />
                  <span className="text-[11px] font-medium text-[#F5F0E6]">
                    Clear Information
                  </span>
                </div>
                <p className="mt-2 text-[10px] text-[#9A9488]">
                  Published details
                </p>
              </div>

              {/* Decorative corner */}
              <div className="absolute bottom-[5%] right-[2%] flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#15120C] text-[#F1CB7E] shadow-xl">
                <ArrowUpRight size={21} />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom editorial strip */}
        <Reveal>
          <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-6 sm:grid-cols-3 sm:items-center">
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#D4AF37]">01</span>
              <span className="text-[10px] tracking-[0.18em] text-[#9A9488]">
                EXPLORE THE CATALOGUE
              </span>
            </div>

            <div className="flex items-center gap-3 sm:justify-center">
              <span className="text-xs text-[#D4AF37]">02</span>
              <span className="text-[10px] tracking-[0.18em] text-[#9A9488]">
                REVIEW PACKAGE DETAILS
              </span>
            </div>

            <div className="flex items-center gap-3 sm:justify-end">
              <span className="text-xs text-[#D4AF37]">03</span>
              <span className="text-[10px] tracking-[0.18em] text-[#9A9488]">
                MAKE INFORMED DECISIONS
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PackagesHero;