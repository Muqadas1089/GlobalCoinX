
import { useState } from "react";
import {
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Wallet,
  Users,
  CircleHelp,
  ArrowUpRight,
} from "lucide-react";
import Reveal from "../components/reveal";

const faqs = [
  {
    question: "What is GlobalCoinX?",
    answer:
      "GlobalCoinX is a digital platform that provides members with account management, referral network visibility and wallet information.",
  },
  {
    question: "How can I join GlobalCoinX?",
    answer:
      "You can begin by creating an account through the Sign Up page. Any additional eligibility or verification requirements will be communicated through the platform.",
  },
  {
    question: "How does the referral system work?",
    answer:
      "Members can access their referral information and explore their network connections through the member portal. Referral activity does not guarantee earnings.",
  },
  {
    question: "Can I withdraw my wallet balance?",
    answer:
      "Withdrawals are currently restricted until the required legal, verification and compliance approvals have been completed.",
  },
  {
    question: "Are earnings guaranteed?",
    answer:
      "No. GlobalCoinX does not guarantee income, profit or returns. Any applicable terms and risks should be reviewed before participating in platform activities.",
  },
  {
    question: "Where can I view my account activity?",
    answer:
      "After signing in, you can explore your member dashboard, profile, team, referrals and wallet overview.",
  },
];

function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-[#050505] px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D4AF37]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#D4AF37]/[0.06] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <Reveal direction="left">
          <div className="relative lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F1CB7E]">
              <Sparkles size={14} />
              FAQs
            </span>

            <h2 className="mt-7 text-4xl font-bold leading-tight text-[#F5F0E6] sm:text-5xl">
              Got Questions?
              <span className="mt-2 block bg-gradient-to-r from-[#D4AF37] via-[#F1CB7E] to-[#D4AF37] bg-clip-text text-transparent">
                We've Got Answers.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#9A9488] sm:text-base">
              Find helpful information about GlobalCoinX, account access,
              referrals and wallet features.
            </p>

            {/* New Left Design */}
            <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-[#D4AF37]/25 bg-gradient-to-br from-[#1C190F] via-[#111111] to-[#080808] p-6 shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:p-7">
              <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#D4AF37]/10 blur-[65px]" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[#D4AF37]/10 blur-[65px]" />

              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A9488]">
                    Knowledge Center
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-[#F5F0E6]">
                    Everything You Need
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E]">
                  <CircleHelp size={23} />
                </div>
              </div>

              <div className="relative my-7 flex items-center justify-center">
                <div className="absolute h-52 w-52 rounded-full border border-[#D4AF37]/10" />
                <div className="absolute h-44 w-44 rounded-full border border-dashed border-[#D4AF37]/25 animate-[spin_25s_linear_infinite]" />
                <div className="absolute h-36 w-36 rounded-full border border-[#D4AF37]/20 animate-[spin_18s_linear_infinite_reverse]" />

                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-gradient-to-br from-[#D4AF37]/20 to-[#111111] shadow-[0_0_55px_rgba(212,175,55,0.15)] transition-all duration-500 hover:scale-110 hover:shadow-[0_0_70px_rgba(212,175,55,0.3)]">
                  <div className="absolute inset-2 rounded-full border border-[#F1CB7E]/20" />
                  <span className="bg-gradient-to-br from-[#F1CB7E] to-[#D4AF37] bg-clip-text text-5xl font-black text-transparent">
                    ?
                  </span>
                  <Sparkles className="absolute -right-2 top-3 text-[#F1CB7E]" size={20} />
                  <Sparkles className="absolute -bottom-1 left-1 text-[#D4AF37]" size={15} />
                </div>

                <div className="absolute left-2 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#17140D] text-[#F1CB7E] shadow-lg transition-transform duration-300 hover:-translate-y-2">
                  <ShieldCheck size={21} />
                </div>

                <div className="absolute right-2 top-7 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#17140D] text-[#F1CB7E] shadow-lg transition-transform duration-300 hover:translate-y-2">
                  <Wallet size={21} />
                </div>

                <div className="absolute bottom-1 left-8 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#17140D] text-[#F1CB7E] shadow-lg transition-transform duration-300 hover:-translate-y-2">
                  <Users size={21} />
                </div>
              </div>

              <div className="relative grid grid-cols-3 gap-2">
                {[
                  { label: "Accounts", value: "01", icon: ShieldCheck },
                  { label: "Referrals", value: "02", icon: Users },
                  { label: "Wallet", value: "03", icon: Wallet },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="group rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/[0.07]"
                    >
                      <Icon
                        size={17}
                        className="mx-auto text-[#D4AF37] transition-transform duration-300 group-hover:scale-110"
                      />
                      <p className="mt-2 text-[10px] font-bold text-[#F1CB7E]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-[10px] text-[#9A9488]">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="relative mt-5 flex items-center justify-between rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/[0.06] px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-[#F1CB7E]">
                    Need clarity?
                  </p>
                  <p className="mt-1 text-[10px] text-[#9A9488]">
                    Explore our frequently asked questions
                  </p>
                </div>
                <ArrowUpRight
                  size={19}
                  className="text-[#D4AF37] transition-transform duration-300 hover:-translate-y-1 hover:translate-x-1"
                />
              </div>
            </div>

            <p className="mt-5 text-xs leading-6 text-[#777064]">
              Explore the questions to learn more about the platform and its
              available features.
            </p>
          </div>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <Reveal key={faq.question} direction="right" delay={index * 70}>
                <div
                  className={`group relative overflow-hidden rounded-2xl border transition-all duration-500 ${
                    isOpen
                      ? "border-[#D4AF37]/50 bg-gradient-to-br from-[#211D12] to-[#111111] shadow-[0_12px_40px_rgba(212,175,55,0.08)]"
                      : "border-white/[0.08] bg-[#111111] hover:-translate-x-1 hover:border-[#D4AF37]/35 hover:bg-[#15130F]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6 sm:py-6"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-all duration-300 ${
                        isOpen
                          ? "bg-gradient-to-br from-[#D4AF37] to-[#F1CB7E] text-black shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                          : "border border-[#D4AF37]/20 bg-[#D4AF37]/[0.06] text-[#D4AF37] group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37]/15"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`flex-1 text-sm font-semibold leading-6 transition-colors duration-300 sm:text-base ${
                        isOpen
                          ? "text-[#F1CB7E]"
                          : "text-[#F5F0E6] group-hover:text-[#F1CB7E]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 border-[#D4AF37]/50 bg-[#D4AF37] text-black"
                          : "border-white/10 text-[#D4AF37] group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37]/10"
                      }`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-[4.5rem] mr-5 border-t border-[#D4AF37]/15 pb-6 pt-4 sm:mr-6">
                        <p className="text-sm leading-7 text-[#B0A797]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#F1CB7E] to-transparent transition-all duration-500 ${
                      isOpen ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
