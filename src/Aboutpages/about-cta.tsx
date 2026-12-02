
import { ArrowRight, Globe2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/reveal";

function AboutCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B0B] px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12),transparent_65%)]" />

      <Reveal>
        <div className="group relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[#D4AF37]/30 bg-gradient-to-br from-[#211C10] via-[#121212] to-[#090909] px-6 py-12 text-center shadow-[0_25px_80px_rgba(0,0,0,0.4)] sm:px-12 sm:py-14 lg:py-16">
          <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#D4AF37]/10 blur-[80px]" />
          <div className="absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[#D4AF37]/10 blur-[80px]" />

          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E] transition-all duration-500 hover:rotate-6 hover:scale-110">
              <Globe2 size={32} />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              Be Part of the Community
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
              Explore the
              <span className="block bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] bg-clip-text text-transparent">
                GlobalCoinX Experience
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#9A9488] sm:text-base">
              Create your account and discover the member tools and
              connected platform experience.
            </p>

            <Link to="/signup" className="group/button mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] px-8 py-4 text-sm font-bold text-[#080808] shadow-[0_8px_30px_rgba(212,175,55,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(212,175,55,0.3)]">
              Get Started
              <ArrowRight size={18} className="transition-transform group-hover/button:translate-x-1" />
            </Link>

            <div className="mx-auto mt-8 flex items-center justify-center gap-2 border-t border-[#D4AF37]/15 pt-6">
              <ShieldCheck size={15} className="text-[#D4AF37]/70" />
              <p className="text-xs leading-6 text-[#777064]">
                Participation is subject to applicable platform terms and eligibility requirements. No income or returns are guaranteed.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-1/2 h-[2px] w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-all duration-700 group-hover:w-2/3" />
        </div>
      </Reveal>
    </section>
  );
}

export default AboutCTA;
