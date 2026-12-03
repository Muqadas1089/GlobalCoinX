
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CircleCheck,
  Globe2,
} from "lucide-react";
import Reveal from "../components/reveal";

function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080808] px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.16),transparent_65%)]" />

      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

      <Reveal className="relative mx-auto max-w-7xl">
        <div className="group relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/30 bg-gradient-to-br from-[#211C10] via-[#111111] to-[#080808] px-6 py-12 text-center shadow-[0_25px_100px_rgba(0,0,0,0.5)] sm:px-12 sm:py-14 lg:px-20 lg:py-16">
          {/* Background Effects */}
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[90px] transition-all duration-700 group-hover:bg-[#D4AF37]/20" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[90px] transition-all duration-700 group-hover:bg-[#D4AF37]/20" />

          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(241,203,126,0.045)_50%,transparent_65%)] opacity-70" />

          {/* Decorative Rings */}
          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-[#D4AF37]/10 transition-transform duration-[2000ms] group-hover:rotate-45 group-hover:scale-110" />
          <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-dashed border-[#D4AF37]/15 animate-[spin_35s_linear_infinite]" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-[#D4AF37]/10" />

          {/* Floating Decorative Icons */}
          <Sparkles
            size={22}
            className="absolute left-[12%] top-[18%] text-[#D4AF37]/50 animate-pulse"
          />
          <Sparkles
            size={16}
            className="absolute right-[14%] bottom-[20%] text-[#F1CB7E]/50 animate-pulse"
          />
          <div className="absolute right-[12%] top-[28%] hidden h-3 w-3 rounded-full bg-[#D4AF37]/60 shadow-[0_0_20px_#D4AF37] sm:block" />
          <div className="absolute bottom-[25%] left-[15%] hidden h-2 w-2 rounded-full bg-[#F1CB7E]/60 shadow-[0_0_15px_#F1CB7E] sm:block" />

          <div className="relative z-10">
            {/* Icon */}
            <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 rounded-3xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 rotate-45 transition-transform duration-500 group-hover:rotate-[135deg]" />

              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#D4AF37]/20 to-[#111111] text-[#F1CB7E] shadow-[0_0_40px_rgba(212,175,55,0.15)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_55px_rgba(212,175,55,0.3)]">
                <ShieldCheck size={34} strokeWidth={1.5} />
              </div>
            </div>

            {/* Label */}
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/[0.07] px-5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37] animate-pulse" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F1CB7E] sm:text-xs">
                Your Journey Starts Here
              </p>
              <Sparkles size={13} className="text-[#D4AF37]" />
            </div>

            {/* Heading */}
            <h2 className="mx-auto mt-7 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#F5F0E6] sm:text-5xl lg:text-6xl">
              Become Part of the
              <span className="mt-2 block bg-gradient-to-r from-[#D4AF37] via-[#F1CB7E] to-[#D4AF37] bg-clip-text text-transparent">
                GlobalCoinX Community
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#A69E8F] sm:text-base">
              Create your account and explore a connected member experience
              designed around your profile, network and wallet information.
            </p>

            {/* Feature Highlights */}
            <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-7 gap-y-4">
              {[
                "Member Dashboard",
                "Network Visibility",
                "Wallet Overview",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-[#C4BBAA] transition-colors duration-300 hover:text-[#F1CB7E]"
                >
                  <CircleCheck size={15} className="text-[#D4AF37]" />
                  {item}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/signup"
                className="group/button relative inline-flex min-w-[190px] items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F1CB7E] to-[#D4AF37] bg-[length:200%_100%] px-9 py-4 text-sm font-extrabold text-[#080808] shadow-[0_8px_30px_rgba(212,175,55,0.2)] transition-all duration-500 hover:-translate-y-1 hover:bg-right hover:shadow-[0_15px_40px_rgba(212,175,55,0.35)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-700 group-hover/button:translate-x-full" />
                <span className="relative">Get Started</span>
                <ArrowRight
                  size={19}
                  className="relative transition-transform duration-300 group-hover/button:translate-x-2"
                />
              </Link>

              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-xs text-[#A69E8F] transition-all duration-300 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/[0.05]">
                <Globe2 size={16} className="text-[#D4AF37]" />
                Explore GlobalCoinX
              </div>
            </div>

            {/* Bottom Notice */}
            <div className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-2 border-t border-[#D4AF37]/15 pt-6">
              <ShieldCheck
                size={15}
                className="mt-0.5 shrink-0 text-[#D4AF37]/70"
              />
              <p className="max-w-xl text-[11px] leading-6 text-[#777064]">
                Participation is subject to applicable platform terms and
                eligibility requirements.
              </p>
            </div>
          </div>

          {/* Bottom Gold Line */}
          <div className="absolute bottom-0 left-1/2 h-[2px] w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-all duration-700 group-hover:w-2/3" />
        </div>
      </Reveal>
    </section>
  );
}

export default FinalCTA;
