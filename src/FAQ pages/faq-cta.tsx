
import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/reveal";

function FaqCTA() {
  return (
    <section className="relative overflow-hidden bg-[#050505] px-5 py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] border border-[#D4AF37]/30 bg-gradient-to-br from-[#1B180F] via-[#121212] to-[#0B0B0B] px-7 py-12 text-center shadow-[0_20px_80px_rgba(0,0,0,0.4)] sm:px-14 sm:py-14 lg:py-16">
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#D4AF37]/15" />
            <div className="absolute -bottom-36 -left-20 h-80 w-80 rounded-full border border-[#D4AF37]/10" />

            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F1CB7E] shadow-[0_0_35px_rgba(212,175,55,0.12)]">
              <MessageCircle size={28} />
            </div>

            <div className="relative mt-7 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#D4AF37]">
              <Sparkles size={14} />
              WE'RE HERE TO HELP
            </div>

            <h2 className="relative mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-tight text-[#F5F0E6] sm:text-5xl">
              Didn't Find What
              <span className="block bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] bg-clip-text text-transparent">
                You're Looking For?
              </span>
            </h2>

            <p className="relative mx-auto mt-5 max-w-xl text-sm leading-8 text-[#9A9488] sm:text-base">
              Our support team is here to help you find the information you
              need. Get in touch and let us know how we can assist you.
            </p>

            <div className="relative mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] px-7 py-4 text-sm font-bold text-black transition hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(212,175,55,0.2)]"
              >
                Contact Support
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-4 text-sm font-semibold text-[#F5F0E6] transition hover:border-[#D4AF37]/50 hover:text-[#F1CB7E]"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default FaqCTA;
