
import {
  ArrowRight,
  ShieldCheck,
  Globe2,
  Sparkles,
  Network,
  Users,
  Wallet,
  LockKeyhole,
  ChartNoAxesCombined,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/reveal";

function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12 lg:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(212,175,55,0.14),transparent_60%)]" />
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal direction="left">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F1CB7E]">
              <Sparkles size={14} /> About GlobalCoinX
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Connecting People
              <span className="mt-2 block bg-gradient-to-r from-[#D4AF37] via-[#F1CB7E] to-[#D4AF37] bg-clip-text text-transparent">
                Through Digital
              </span>
              Experiences.
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-[#9A9488] sm:text-base">
              GlobalCoinX is a digital platform designed to bring member
              account management, referral network visibility and wallet
              information together in one connected experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] px-7 py-4 text-sm font-bold text-[#080808] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(212,175,55,0.3)]"
              >
                Join Our Community
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-4 text-sm font-semibold transition-all duration-300 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/[0.06]"
              >
                Member Login
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right">
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center py-16 sm:py-20">
            <div className="absolute h-[340px] w-[340px] rounded-full border border-[#D4AF37]/10 sm:h-[420px] sm:w-[420px]" />

            <div className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-[#D4AF37]/20 animate-[spin_35s_linear_infinite] sm:h-[370px] sm:w-[370px]" />

            <div className="absolute h-[230px] w-[230px] rounded-full border border-[#D4AF37]/20 animate-[spin_25s_linear_infinite_reverse] sm:h-[300px] sm:w-[300px]" />

            <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-gradient-to-br from-[#292110] via-[#15120B] to-[#080808] shadow-[0_0_100px_rgba(212,175,55,0.18)] sm:h-64 sm:w-64">
              <div className="absolute inset-4 rounded-full border border-[#D4AF37]/20" />

              <div className="relative flex h-36 w-36 items-center justify-center rounded-full [perspective:800px] sm:h-40 sm:w-40">
                <div className="absolute inset-0 rounded-full border border-[#D4AF37]/30 bg-[radial-gradient(circle_at_30%_30%,rgba(241,203,126,0.35),rgba(212,175,55,0.08)_45%,rgba(0,0,0,0.8)_75%)] shadow-[inset_-12px_-10px_25px_rgba(0,0,0,0.8),0_0_35px_rgba(212,175,55,0.18)]" />

                <div className="absolute inset-0 overflow-hidden rounded-full">
                  <div className="absolute inset-y-0 left-1/2 w-[45%] -translate-x-1/2 rounded-full border-x border-[#F1CB7E]/40 bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent animate-[spin_12s_linear_infinite]" />

                  <div className="absolute inset-y-0 left-1/2 w-[75%] -translate-x-1/2 rounded-full border-x border-[#D4AF37]/30 animate-[spin_18s_linear_infinite_reverse]" />

                  <div className="absolute inset-x-0 top-1/2 h-[45%] -translate-y-1/2 rounded-full border-y border-[#F1CB7E]/30" />
                </div>

                <Globe2
                  size={112}
                  strokeWidth={0.8}
                  className="relative z-10 text-[#D4AF37] animate-[spin_35s_linear_infinite]"
                />

                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-[#F1CB7E]/10 to-transparent" />
              </div>

              <Sparkles
                size={22}
                className="absolute right-8 top-10 text-[#F1CB7E] animate-pulse"
              />
            </div>

            <div className="absolute left-0 top-8 animate-[bounce_5s_ease-in-out_infinite] rounded-2xl border border-[#D4AF37]/25 bg-[#15130F]/95 p-4 shadow-[0_10px_35px_rgba(0,0,0,0.4)] backdrop-blur-xl">
              <ShieldCheck size={23} className="text-[#D4AF37]" />
              <p className="mt-2 text-xs font-semibold">Member Focused</p>
            </div>

            <div className="absolute bottom-8 right-0 animate-[bounce_6s_ease-in-out_infinite] rounded-2xl border border-[#D4AF37]/25 bg-[#15130F]/95 p-4 shadow-[0_10px_35px_rgba(0,0,0,0.4)] backdrop-blur-xl">
              <Network size={23} className="text-[#D4AF37]" />
              <p className="mt-2 text-xs font-semibold">Connected Experience</p>
            </div>

            <div className="absolute -right-2 top-0 hidden animate-[bounce_5.5s_ease-in-out_infinite] rounded-2xl border border-[#D4AF37]/25 bg-[#15130F]/95 p-3 shadow-xl backdrop-blur-xl sm:block">
              <Users size={21} className="text-[#D4AF37]" />
              <p className="mt-2 text-[11px] font-semibold">Member Network</p>
            </div>

            <div className="absolute -left-5 bottom-4 hidden animate-[bounce_6.5s_ease-in-out_infinite] rounded-2xl border border-[#D4AF37]/25 bg-[#15130F]/95 p-3 shadow-xl backdrop-blur-xl sm:block">
              <Wallet size={21} className="text-[#D4AF37]" />
              <p className="mt-2 text-[11px] font-semibold">Wallet Overview</p>
            </div>

            <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 animate-[bounce_7s_ease-in-out_infinite] rounded-2xl border border-[#D4AF37]/25 bg-[#15130F]/95 p-3 shadow-xl backdrop-blur-xl">
              <LockKeyhole size={21} className="text-[#D4AF37]" />
              <p className="mt-2 text-[11px] font-semibold">Secure Access</p>
            </div>

            <div className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 animate-[bounce_5s_ease-in-out_infinite] rounded-2xl border border-[#D4AF37]/25 bg-[#15130F]/95 p-3 shadow-xl backdrop-blur-xl sm:block">
              <ChartNoAxesCombined size={21} className="text-[#D4AF37]" />
              <p className="mt-2 text-[11px] font-semibold">Network Insights</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutHero;
