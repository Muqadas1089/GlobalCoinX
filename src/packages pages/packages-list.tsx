
import { Sparkles, ShieldCheck, ArrowUpRight } from "lucide-react";
import Reveal from "../components/reveal";
import { type PackageItem } from "./package-card";

const DUMMY_PACKAGES: PackageItem[] = [
  {
    id: "demo-1",
    name: "Starter Package",
    title: "Starter Package",
    description:
      "A simple starting option to explore the GlobalCoinX platform and its essential member features.",
    price: 49,
    currency: "USD",
    benefits: [
      "Personal account access",
      "Member dashboard",
      "Profile management",
      "Referral link visibility",
      "Basic platform support",
    ],
  },
  {
    id: "demo-2",
    name: "Professional Package",
    title: "Professional Package",
    description:
      "An enhanced platform experience with additional account visibility and useful member tools.",
    price: 99,
    currency: "USD",
    benefits: [
      "Everything in Starter",
      "Advanced dashboard overview",
      "Team network visibility",
      "Referral performance insights",
      "Detailed account activity",
      "Priority platform support",
    ],
  },
  {
    id: "demo-3",
    name: "Enterprise Package",
    title: "Enterprise Package",
    description:
      "A comprehensive platform experience with an extended collection of member features and tools.",
    price: 199,
    currency: "USD",
    benefits: [
      "Everything in Professional",
      "Extended dashboard insights",
      "Detailed team overview",
      "Advanced activity reports",
      "Enhanced account tools",
      "Dedicated platform assistance",
    ],
  },
];

function PackagesList() {
  return (
    <section
      id="available-packages"
      className="relative isolate overflow-hidden bg-[#050505] px-5 py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[450px] w-[750px] -translate-x-1/2 rounded-full bg-[#D4AF37]/[0.06] blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#D4AF37]/[0.04] blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(212,175,55,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.15)_1px,transparent_1px)] [background-size:65px_65px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <Reveal>
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 lg:mb-14">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/[0.06] px-4 py-2">
              <Sparkles size={13} className="text-[#F1CB7E]" />
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#F1CB7E]">
                AVAILABLE COLLECTION
              </span>
            </div>

            <h2 className="text-4xl font-semibold tracking-tight text-[#F5F0E6] sm:text-6xl">
              Choose Your
              <span className="mt-2 block font-serif font-normal italic text-[#D4AF37]">
                Experience
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#9A9488] sm:text-base">
              Explore our sample package collection and discover the
              platform features presented with each option.
            </p>
          </div>
        </Reveal>

        {/* Package Cards */}
        <div className="grid items-stretch gap-7 lg:grid-cols-3">
          {DUMMY_PACKAGES.map((item, index) => (
            <Reveal key={item.id}>
              <div
                className={`group relative h-full ${
                  index === 1 ? "lg:-translate-y-5" : ""
                }`}
              >
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2">
                    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#F1CB7E] to-[#D4AF37] px-5 py-2 text-[10px] font-bold tracking-[0.16em] text-[#080808] shadow-[0_5px_25px_rgba(212,175,55,0.25)]">
                      <Sparkles size={12} />
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border bg-gradient-to-b from-[#17150F] to-[#0C0C0B] p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_65px_rgba(212,175,55,0.10)] sm:p-8 ${
                    index === 1
                      ? "border-[#D4AF37]/60 shadow-[0_15px_55px_rgba(212,175,55,0.08)]"
                      : "border-white/10 hover:border-[#D4AF37]/45"
                  }`}
                >
                  {/* Card Glow */}
                  <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#D4AF37]/[0.08] blur-[65px] transition duration-500 group-hover:bg-[#D4AF37]/[0.15]" />

                  {/* Top */}
                  <div className="relative flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                        index === 1
                          ? "border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F1CB7E]"
                          : "border-white/10 bg-white/[0.04] text-[#D4AF37]"
                      }`}
                    >
                      {index === 0 ? (
                        <ShieldCheck size={22} />
                      ) : index === 1 ? (
                        <Sparkles size={22} />
                      ) : (
                        <ArrowUpRight size={22} />
                      )}
                    </div>

                    <span className="text-[10px] tracking-[0.2em] text-[#777064]">
                      OPTION 0{index + 1}
                    </span>
                  </div>

                  {/* Package Name */}
                  <div className="relative mt-8">
                    <h3 className="text-2xl font-semibold text-[#F5F0E6]">
                      {item.name}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#9A9488]">
                      {item.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="relative mt-7 border-y border-white/10 py-6">
                    <div className="flex items-end gap-2">
                      <span className="mb-1 text-sm text-[#9A9488]">$</span>
                      <span className="font-serif text-5xl text-[#F1CB7E]">
                        {item.price}
                      </span>
                      <span className="mb-2 text-xs text-[#777064]">
                        USD
                      </span>
                    </div>
                    <p className="mt-2 text-[10px] tracking-[0.18em] text-[#777064]">
                      SAMPLE DISPLAY PRICE
                    </p>
                  </div>

                  {/* Features */}
                  <div className="relative mt-7 flex-1">
                    <p className="mb-5 text-[10px] font-semibold tracking-[0.2em] text-[#F1CB7E]">
                      PACKAGE FEATURES
                    </p>

                    <ul className="space-y-4">
                      {item.benefits?.map((benefit, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start gap-3 text-sm text-[#C5BFB2]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/[0.08]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                          </span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom */}
                  <div className="relative mt-9 border-t border-white/10 pt-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-[0.15em] text-[#777064]">
                        SAMPLE PACKAGE
                      </span>

                      <span className="flex items-center gap-2 text-xs text-[#F1CB7E]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                        Preview Only
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Note */}
        <Reveal>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center sm:mt-10 lg:mt-12">
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

            <p className="max-w-2xl text-xs leading-7 text-[#777064]">
              These package names, prices and features are illustrative
              examples created for frontend presentation and client review.
              They do not represent actual GlobalCoinX offers.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PackagesList;
