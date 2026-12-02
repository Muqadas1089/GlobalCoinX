
import { useMemo, useState } from "react";
import {
  ChevronDown,
  Search,
  Globe2,
  Package,
  UserRound,
  ShieldCheck,
  CircleHelp,
} from "lucide-react";
import Reveal from "../components/reveal";

const categories = [
  { name: "All Questions", icon: CircleHelp },
  { name: "General", icon: Globe2 },
  { name: "Packages", icon: Package },
  { name: "Account", icon: UserRound },
  { name: "Security", icon: ShieldCheck },
];

const faqs = [
  {
    category: "General",
    question: "What is GlobalCoinX?",
    answer:
      "GlobalCoinX is a digital platform designed to provide members with account management, referral network visibility and wallet information through a centralized interface.",
  },
  {
    category: "General",
    question: "How does GlobalCoinX work?",
    answer:
      "Users can explore the platform, create an account and access the features available to their membership. The platform provides a structured experience for viewing account information and navigating its services.",
  },
  {
    category: "General",
    question: "Who can use GlobalCoinX?",
    answer:
      "Anyone who meets the platform's applicable eligibility requirements can register. Users should review the platform's terms and conditions before creating an account.",
  },
  {
    category: "Packages",
    question: "What packages are available?",
    answer:
      "GlobalCoinX may display different membership packages with their respective descriptions and features. Please review the Packages page for the latest available information.",
  },
  {
    category: "Packages",
    question: "Can I compare different packages?",
    answer:
      "Yes. You can explore the package descriptions and compare the features displayed on the Packages page to understand the differences between available options.",
  },
  {
    category: "Packages",
    question: "Do packages guarantee any earnings?",
    answer:
      "No package should be considered a guarantee of income, profit or financial returns. Always review the applicable terms, conditions and risk disclosures before making a decision.",
  },
  {
    category: "Account",
    question: "How can I create an account?",
    answer:
      "Visit the Sign Up page and provide the required information. Make sure your details are accurate and review the platform's terms before completing registration.",
  },
  {
    category: "Account",
    question: "What if I forget my password?",
    answer:
      "Use the password recovery option on the login page, if available, and follow the instructions to regain access to your account.",
  },
  {
    category: "Account",
    question: "Can I update my account information?",
    answer:
      "Account information can be reviewed and updated through the available account settings, where supported by the platform.",
  },
  {
    category: "Security",
    question: "How can I keep my account secure?",
    answer:
      "Use a strong and unique password, keep your login details private, and never share verification codes with anyone. Always access the platform through its official website.",
  },
  {
    category: "Security",
    question: "Will GlobalCoinX ask for my password?",
    answer:
      "Never share your password with another person. Be cautious of suspicious messages or websites claiming to represent GlobalCoinX.",
  },
  {
    category: "Security",
    question: "How can I report a suspicious activity?",
    answer:
      "Contact the platform's official support channel and provide relevant details about the activity. Do not share your password or private verification codes.",
  },
];

function FaqQuestions() {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState("");

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        faq.category === activeCategory;

      const matchesSearch =
        faq.question.toLowerCase().includes(search.toLowerCase()) ||
        faq.answer.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <section
      id="faq-questions"
      className="relative overflow-hidden bg-[#0A0A0A] px-5 py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#D4AF37]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.25em] text-[#D4AF37]">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="mt-4 text-4xl font-semibold text-[#F5F0E6] sm:text-5xl">
                Find Your <span className="text-[#D4AF37]">Answers.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#9A9488] sm:text-base">
                Browse through the topics or search for something specific.
                We've organized everything to make finding answers easier.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#121212] px-4 py-3 text-sm text-[#9A9488]">
              <Search size={17} className="text-[#D4AF37]" />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setOpenIndex(null);
                }}
                placeholder="Filter questions..."
                className="w-44 bg-transparent text-[#F5F0E6] outline-none placeholder:text-[#777168] sm:w-52"
              />
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[250px_1fr] lg:gap-10">
          <Reveal>
            <aside className="h-fit rounded-2xl border border-white/10 bg-[#111111] p-4 lg:sticky lg:top-28">
              <p className="mb-4 px-3 text-[10px] font-bold tracking-[0.2em] text-[#777168]">
                BROWSE BY TOPIC
              </p>

              <div className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
                {categories.map((category) => {
                  const Icon = category.icon;
                  const isActive = activeCategory === category.name;

                  return (
                    <button
                      key={category.name}
                      onClick={() => {
                        setActiveCategory(category.name);
                        setOpenIndex(null);
                      }}
                      className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                        isActive
                          ? "bg-[#D4AF37] text-black shadow-[0_5px_25px_rgba(212,175,55,0.15)]"
                          : "text-[#9A9488] hover:bg-white/[0.05] hover:text-[#F1CB7E]"
                      }`}
                    >
                      <Icon size={17} />
                      {category.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 hidden rounded-xl border border-[#D4AF37]/15 bg-[#D4AF37]/[0.05] p-4 lg:block">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#D4AF37]/15 text-[#F1CB7E]">
                  <CircleHelp size={19} />
                </div>
                <p className="text-sm font-semibold text-[#F5F0E6]">
                  Still curious?
                </p>
                <p className="mt-2 text-xs leading-6 text-[#9A9488]">
                  Explore the answers or reach out to the support team.
                </p>
              </div>
            </aside>
          </Reveal>

          <Reveal>
            <div className="space-y-3">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, index) => {
                  const isOpen = openIndex === index;

                  return (
                    <div
                      key={faq.question}
                      className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "border-[#D4AF37]/45 bg-[#15130E]"
                          : "border-white/[0.08] bg-[#111111] hover:border-[#D4AF37]/25"
                      }`}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                      >
                        <div className="flex items-center gap-4">
                          <span
                            className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold sm:flex ${
                              isOpen
                                ? "bg-[#D4AF37] text-black"
                                : "bg-white/[0.05] text-[#D4AF37]"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`text-sm font-semibold leading-6 sm:text-base ${
                              isOpen ? "text-[#F1CB7E]" : "text-[#F5F0E6]"
                            }`}
                          >
                            {faq.question}
                          </span>
                        </div>

                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 border-[#D4AF37] bg-[#D4AF37] text-black"
                              : "border-white/10 text-[#D4AF37] group-hover:border-[#D4AF37]/50"
                          }`}
                        >
                          <ChevronDown size={17} />
                        </span>
                      </button>

                      <div
                        className={`grid transition-all duration-300 ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="border-t border-white/[0.07] px-5 pb-6 pt-5 text-sm leading-8 text-[#9A9488] sm:px-7 sm:pl-[76px]">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="rounded-2xl border border-white/10 bg-[#111111] px-6 py-16 text-center">
                  <Search className="mx-auto mb-4 text-[#D4AF37]" size={30} />
                  <h3 className="text-lg font-semibold text-[#F5F0E6]">
                    No questions found
                  </h3>
                  <p className="mt-2 text-sm text-[#9A9488]">
                    Try another search term or choose a different category.
                  </p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("All Questions");
                      setOpenIndex(0);
                    }}
                    className="mt-5 text-sm font-semibold text-[#F1CB7E] hover:text-[#D4AF37]"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default FaqQuestions;
