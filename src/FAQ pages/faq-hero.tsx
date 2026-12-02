
import { useState } from "react";
import {
  Search,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import Reveal from "../components/reveal";

function FaqHero() {
  const [search, setSearch] = useState("");

  return (
    <section className="relative isolate overflow-hidden bg-[#050505] px-5 pb-12 pt-12 sm:pb-14 sm:pt-14 md:pb-16 md:pt-16 lg:pb-20 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[130px]" />
        <div className="absolute -right-20 top-20 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(#D4AF37_1px,transparent_1px),linear-gradient(90deg,#D4AF37_1px,transparent_1px)] [background-size:55px_55px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <Reveal>
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#F1CB7E]">
                <Sparkles size={14} />
                HELP & SUPPORT CENTER
              </div>

              <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight text-[#F5F0E6] sm:text-6xl lg:text-7xl">
                Questions?
                <br />
                <span className="bg-gradient-to-r from-[#D4AF37] via-[#F1CB7E] to-[#A77C20] bg-clip-text text-transparent">
                  We've Got
                </span>
                <br />
                Answers.
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-[#9A9488] sm:text-lg">
                Everything you need to know about GlobalCoinX, all in one
                place. Explore our answers and get the clarity you need.
              </p>

              <div className="mt-9 flex max-w-xl items-center gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#121212] p-2 shadow-[0_15px_60px_rgba(0,0,0,0.35)] transition focus-within:border-[#D4AF37]/70">
                <Search className="ml-3 shrink-0 text-[#D4AF37]" size={21} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search your question..."
                  className="w-full bg-transparent py-3 text-sm text-[#F5F0E6] outline-none placeholder:text-[#777168]"
                />
                <button
                  onClick={() =>
                    document.getElementById("faq-questions")?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                  className="shrink-0 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] px-5 py-3 text-sm font-bold text-black transition hover:brightness-110"
                >
                  Search
                </button>
              </div>

              <div className="mt-7 flex flex-wrap gap-6 text-sm text-[#9A9488]">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#D4AF37]" />
                  Clear Information
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle size={16} className="text-[#D4AF37]" />
                  Helpful Answers
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-10 rounded-full bg-[#D4AF37]/10 blur-[90px]" />

              <div className="relative overflow-hidden rounded-[32px] border border-[#D4AF37]/25 bg-gradient-to-br from-[#1A1A1A] via-[#101010] to-[#080808] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.6)] sm:p-10">
                <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-[#D4AF37]/15" />
                <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-[#D4AF37]/15" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#9A9488]">
                      KNOWLEDGE HUB
                    </span>
                    <span className="rounded-full border border-[#D4AF37]/30 px-3 py-1 text-[10px] font-semibold text-[#F1CB7E]">
                      GCX SUPPORT
                    </span>
                  </div>

                  <div className="my-8 flex justify-center sm:my-10">
                    <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-gradient-to-br from-[#D4AF37]/20 via-[#1A1A1A] to-[#080808] shadow-[0_0_70px_rgba(212,175,55,0.12)]">
                      <div className="absolute inset-3 rounded-full border border-[#D4AF37]/20" />
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#F1CB7E]/50 bg-[#D4AF37]/10">
                        <span className="bg-gradient-to-b from-[#F1CB7E] to-[#A77C20] bg-clip-text text-7xl font-bold text-transparent">
                          ?
                        </span>
                      </div>
                      <div className="absolute -right-2 top-7 rounded-full border border-[#D4AF37]/30 bg-[#121212] p-3 text-[#F1CB7E]">
                        <Sparkles size={19} />
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <h2 className="text-2xl font-semibold text-[#F5F0E6]">
                      Knowledge Starts Here
                    </h2>
                    <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#9A9488]">
                      Find helpful information and understand the platform
                      with confidence.
                    </p>
                  </div>

                  <div className="mt-9 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-xs tracking-wider text-[#9A9488]">
                      YOUR QUESTIONS MATTER
                    </span>
                    <ArrowUpRight size={19} className="text-[#D4AF37]" />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#D4AF37]/25 bg-[#171717] px-5 py-4 shadow-xl sm:block">
                <p className="text-xs text-[#9A9488]">Explore with ease</p>
                <p className="mt-1 text-sm font-semibold text-[#F1CB7E]">
                  Answers made simple
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default FaqHero;
