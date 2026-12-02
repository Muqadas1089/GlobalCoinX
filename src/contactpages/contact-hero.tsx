
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Sparkles,
  Send,
} from "lucide-react";
import Reveal from "../components/reveal";

function ContactHero() {
  const messages = [
    "Let's start a conversation",
    "Your questions matter to us",
    "We're always happy to connect",
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#050505]">
      {/* Top Announcement Strip */}
      <div className="relative overflow-hidden border-y border-[#D4AF37]/20 bg-[#D4AF37] py-3">
        <div className="flex w-max animate-[contactTicker_25s_linear_infinite]">
          {[...messages, ...messages, ...messages].map((message, index) => (
            <div
              key={index}
              className="flex shrink-0 items-center gap-7 px-7"
            >
              <Sparkles size={14} className="text-black/70" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-black sm:text-xs">
                {message}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-black/50" />
            </div>
          ))}
        </div>
      </div>

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 top-20 h-[550px] w-[550px] rounded-full bg-[#D4AF37]/[0.07] blur-[150px]" />
        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/[0.04] blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(212,175,55,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.4)_1px,transparent_1px)] [background-size:65px_65px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5">
        {/* Hero Main */}
        <div className="grid min-h-[560px] items-center gap-8 py-10 sm:min-h-[600px] sm:py-12 lg:min-h-[640px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-14">
          {/* Left Content */}
          <div className="relative z-10">
            <Reveal>
              <div className="mb-8 inline-flex items-center gap-3 border border-[#D4AF37]/25 bg-[#D4AF37]/[0.06] px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#F1CB7E]">
                  Let's Connect
                </span>
              </div>

              <h1 className="max-w-[700px] text-[clamp(3.8rem,7vw,7rem)] font-semibold leading-[0.9] tracking-[-0.075em] text-[#F5F0E6]">
                Every great
                <br />
                connection
                <br />
                <span className="font-serif font-normal italic text-[#D4AF37]">
                  starts here.
                </span>
              </h1>

              <p className="mt-8 max-w-[440px] text-sm leading-7 text-[#9A9488] sm:text-base">
                Whether you have a question, need assistance, or want to
                explore GlobalCoinX, our team is ready to hear from you.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href="#contact-form"
                  className="group inline-flex items-center gap-4 bg-[#D4AF37] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all duration-300 hover:bg-[#F1CB7E]"
                >
                  Get in touch
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

                <span className="text-xs text-white/40">
                  We'd love to hear from you.
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Visual */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="relative overflow-hidden border border-[#D4AF37]/20 bg-[#11100D] p-6 sm:p-9">
                <div className="absolute right-0 top-0 h-48 w-48 bg-[#D4AF37]/10 blur-[80px]" />

                <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]">
                      GlobalCoinX
                    </p>
                    <p className="mt-2 text-xs text-white/45">
                      Communication starts with a hello
                    </p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#D4AF37]">
                    <MessageCircle size={19} />
                  </div>
                </div>

                <div className="relative flex min-h-[290px] flex-col justify-center py-10">
                  <div className="absolute right-2 top-8 h-40 w-40 rounded-full border border-[#D4AF37]/10 sm:right-8 sm:h-52 sm:w-52" />
                  <div className="absolute right-7 top-12 h-32 w-32 rounded-full border border-[#D4AF37]/20 sm:right-14 sm:h-44 sm:w-44" />

                  <div className="relative z-10">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                      We are listening
                    </p>

                    <h2 className="mt-5 max-w-[330px] text-5xl font-semibold leading-[1] tracking-[-0.06em] text-[#F5F0E6] sm:text-6xl">
                      Your voice
                      <br />
                      <span className="font-serif font-normal italic text-[#D4AF37]">
                        matters.
                      </span>
                    </h2>

                    <div className="mt-8 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] text-black">
                        <Send size={16} />
                      </div>
                      <span className="text-xs tracking-wide text-white/60">
                        Start a meaningful conversation
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-white/35">
                    Always here to help
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#D4AF37]">
                    GCX / 01
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-3 -z-10 h-full w-full border border-[#D4AF37]/20" />
            </div>
          </Reveal>
        </div>

        {/* Bottom Contact Details */}
        <Reveal>
          <div className="grid gap-5 border-t border-white/10 py-6 sm:grid-cols-2 sm:items-center sm:py-7 lg:grid-cols-3">
            <div className="flex items-center gap-4">
              <Mail className="text-[#D4AF37]" size={20} />
              <div>
                <p className="text-[9px] uppercase tracking-[0.25em] text-white/35">
                  Email
                </p>
                <p className="mt-1 text-sm text-[#F5F0E6]">
                  support@globalcoinx.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MessageCircle className="text-[#D4AF37]" size={20} />
              <div>
                <p className="text-[9px] uppercase tracking-[0.25em] text-white/35">
                  Support
                </p>
                <p className="mt-1 text-sm text-[#F5F0E6]">
                  We're here to assist you
                </p>
              </div>
            </div>

            <a
              href="#contact-form"
              className="group flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] lg:justify-end"
            >
              Send us a message
              <ArrowDown
                size={16}
                className="transition-transform group-hover:translate-y-1"
              />
            </a>
          </div>
        </Reveal>
      </div>

      <style>
        {`
          @keyframes contactTicker {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-33.333%);
            }
          }
        `}
      </style>
    </section>
  );
}

export default ContactHero;
