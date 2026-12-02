
import {
  ShieldCheck,
  Eye,
  FileCheck2,
  LockKeyhole,
  ArrowUpRight,
  Fingerprint,
} from "lucide-react";
import Reveal from "../components/reveal";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Account Protection",
    description:
      "Account-focused features designed with security and responsible access in mind.",
  },
  {
    icon: Eye,
    title: "Transparent Information",
    description:
      "View available account information and activity records through your member portal.",
  },
  {
    icon: FileCheck2,
    title: "Compliance Awareness",
    description:
      "Applicable verification, legal and compliance requirements must be fulfilled.",
  },
  {
    icon: LockKeyhole,
    title: "Controlled Wallet Access",
    description:
      "Wallet information is available for review. Withdrawals remain restricted until required approvals.",
  },
];

function TrustSection() {
  return (
    <section className="relative overflow-hidden bg-[#090909] px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D4AF37]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#D4AF37]/[0.06] blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <Reveal direction="left">
          <div className="relative mx-auto max-w-lg">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/25 bg-gradient-to-br from-[#211D12] via-[#121212] to-[#080808] p-8 shadow-[0_25px_80px_rgba(0,0,0,0.4)] transition-all duration-500 hover:border-[#D4AF37]/50 sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D4AF37]/15 blur-[90px]" />

              <div className="relative flex items-center justify-between">
                <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F1CB7E]">
                  Trust & Transparency
                </span>

                <Fingerprint
                  size={24}
                  className="text-[#D4AF37]/60"
                />
              </div>

              <div className="relative mx-auto my-12 flex h-52 w-52 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-[#D4AF37]/15 animate-[spin_18s_linear_infinite]" />
                <div className="absolute inset-4 rounded-full border border-dashed border-[#D4AF37]/30 animate-[spin_25s_linear_infinite_reverse]" />
                <div className="absolute inset-9 rounded-full bg-[#D4AF37]/[0.07] blur-xl" />

                <div className="relative flex h-32 w-32 items-center justify-center rounded-[2rem] border border-[#D4AF37]/40 bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/[0.03] text-[#F1CB7E] shadow-[0_0_55px_rgba(212,175,55,0.18)] transition-all duration-500 hover:scale-110 hover:rotate-6 hover:shadow-[0_0_70px_rgba(212,175,55,0.3)]">
                  <ShieldCheck size={70} strokeWidth={1.2} />
                </div>

                <div className="absolute right-0 top-9 flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#17140D] text-[#F1CB7E] shadow-lg">
                  <LockKeyhole size={17} />
                </div>

                <div className="absolute bottom-7 left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#17140D] text-[#F1CB7E] shadow-lg">
                  <Eye size={17} />
                </div>
              </div>

              <div className="relative text-center">
                <h2 className="text-2xl font-bold leading-tight text-[#F5F0E6] sm:text-3xl">
                  Clear Information.
                  <span className="mt-1 block bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] bg-clip-text text-transparent">
                    Responsible Experience.
                  </span>
                </h2>

                <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-[#9A9488]">
                  GlobalCoinX brings account information, network visibility
                  and wallet records together in one member experience.
                </p>
              </div>

              <div className="relative mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 transition-all duration-300 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/[0.05]">
                  <ShieldCheck size={18} className="text-[#D4AF37]" />
                  <p className="mt-2 text-xs font-semibold text-[#F5F0E6]">
                    Account Security
                  </p>
                  <p className="mt-1 text-[10px] text-[#9A9488]">
                    Responsible access
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 transition-all duration-300 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/[0.05]">
                  <FileCheck2 size={18} className="text-[#D4AF37]" />
                  <p className="mt-2 text-xs font-semibold text-[#F5F0E6]">
                    Compliance
                  </p>
                  <p className="mt-1 text-[10px] text-[#9A9488]">
                    Applicable requirements
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal direction="right">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
                Built Around Responsibility
              </p>

              <h3 className="mt-4 max-w-xl text-3xl font-bold leading-tight text-[#F5F0E6] sm:text-4xl">
                A Platform Experience With
                <span className="text-[#F1CB7E]"> Clarity at Every Step.</span>
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#9A9488]">
                Important account actions remain subject to applicable
                verification, eligibility and compliance requirements.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {trustItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} direction="right" delay={index * 100}>
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#181818] to-[#101010] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/50 hover:bg-[#19160F] hover:shadow-[0_15px_40px_rgba(212,175,55,0.09)]">
                    <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#D4AF37]/[0.04] blur-2xl transition-all duration-500 group-hover:bg-[#D4AF37]/20" />

                    <div className="relative flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#F1CB7E] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black">
                        <Icon size={22} strokeWidth={1.7} />
                      </div>

                      <ArrowUpRight
                        size={18}
                        className="text-[#D4AF37]/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F1CB7E]"
                      />
                    </div>

                    <h4 className="relative mt-6 text-base font-semibold text-[#F5F0E6] transition-colors duration-300 group-hover:text-[#F1CB7E]">
                      {item.title}
                    </h4>

                    <p className="relative mt-3 text-xs leading-6 text-[#9A9488] transition-colors duration-300 group-hover:text-[#C4BBAA]">
                      {item.description}
                    </p>

                    <div className="absolute bottom-0 left-6 right-6 h-px origin-left scale-x-0 bg-gradient-to-r from-[#D4AF37] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal direction="right" delay={300}>
            <div className="mt-6 rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-r from-[#D4AF37]/[0.10] via-[#17140D] to-[#111111] p-5 transition-all duration-300 hover:border-[#D4AF37]/50 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F1CB7E]">
                  <ShieldCheck size={23} />
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#F1CB7E]">
                    Important Account Notice
                  </h4>

                  <p className="mt-2 text-xs leading-6 text-[#9A9488]">
                    No income or return is guaranteed. Wallet balances and
                    transactions are subject to account records and applicable
                    platform rules.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
