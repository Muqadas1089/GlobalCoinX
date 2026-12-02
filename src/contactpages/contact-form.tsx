
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
  UserRound,
} from "lucide-react";
import Reveal from "../components/reveal";

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact-form"
      className="relative overflow-hidden bg-[#0A0A0A] px-5 py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#D4AF37]/[0.05] blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="text-xs font-bold tracking-[0.25em] text-[#D4AF37]">
              YOUR MESSAGE, OUR ATTENTION
            </span>

            <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#F5F0E6] sm:text-5xl">
              Tell us what's
              <span className="block text-[#D4AF37]">on your mind.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#9A9488] sm:text-base">
              Fill in the details and share your question with us. Whether
              it's about the platform, your account or general information,
              we're ready to listen.
            </p>

            <div className="mt-8 space-y-6 sm:mt-10">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/[0.07] text-[#F1CB7E]">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F0E6]">
                    Email Support
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#9A9488]">
                    Send us your questions through the official support
                    channel.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/[0.07] text-[#F1CB7E]">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F0E6]">
                    General Enquiries
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#9A9488]">
                    Let us know what you'd like to learn about GlobalCoinX.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 border-l-2 border-[#D4AF37] pl-5">
              <p className="text-sm italic leading-7 text-[#9A9488]">
                "A good conversation can make everything clearer."
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-[#D4AF37]/20 bg-gradient-to-br from-[#171717] to-[#0D0D0D] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)] sm:p-10 lg:p-12">
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#D4AF37]/[0.04] blur-[90px]" />

            <div className="relative">
              <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37]">
                    CONTACT FORM
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-[#F5F0E6]">
                    Send a Message
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E]">
                  <Send size={20} />
                </div>
              </div>

              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#3DCF8E]/30 bg-[#3DCF8E]/10 text-[#3DCF8E]">
                    <CheckCircle2 size={38} />
                  </div>
                  <h3 className="mt-7 text-2xl font-semibold text-[#F5F0E6]">
                    Message Preview Complete!
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#9A9488]">
                    Your form interaction is working. This is currently a
                    frontend demo; no message has been sent.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 px-6 py-3 text-sm font-semibold text-[#F1CB7E] transition hover:bg-[#D4AF37]/10"
                  >
                    Write another message
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-3 block text-xs font-semibold tracking-wider text-[#C9C1B2]">
                        FULL NAME
                      </label>
                      <div className="flex items-center rounded-xl border border-white/10 bg-[#090909] transition focus-within:border-[#D4AF37]/60">
                        <UserRound className="ml-4 shrink-0 text-[#D4AF37]" size={17} />
                        <input
                          required
                          type="text"
                          placeholder="Your name"
                          className="w-full bg-transparent px-4 py-4 text-sm text-[#F5F0E6] outline-none placeholder:text-[#68635B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-xs font-semibold tracking-wider text-[#C9C1B2]">
                        EMAIL ADDRESS
                      </label>
                      <div className="flex items-center rounded-xl border border-white/10 bg-[#090909] transition focus-within:border-[#D4AF37]/60">
                        <Mail className="ml-4 shrink-0 text-[#D4AF37]" size={17} />
                        <input
                          required
                          type="email"
                          placeholder="you@example.com"
                          className="w-full bg-transparent px-4 py-4 text-sm text-[#F5F0E6] outline-none placeholder:text-[#68635B]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-3 block text-xs font-semibold tracking-wider text-[#C9C1B2]">
                      SUBJECT
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="w-full appearance-none rounded-xl border border-white/10 bg-[#090909] px-5 py-4 text-sm text-[#9A9488] outline-none transition focus:border-[#D4AF37]/60"
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      <option value="general">General Enquiry</option>
                      <option value="account">Account Assistance</option>
                      <option value="packages">Packages Information</option>
                      <option value="technical">Technical Support</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-3 block text-xs font-semibold tracking-wider text-[#C9C1B2]">
                      YOUR MESSAGE
                    </label>
                    <textarea
                      required
                      rows={6}
                      placeholder="Tell us how we can help you..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#090909] px-5 py-4 text-sm leading-7 text-[#F5F0E6] outline-none transition placeholder:text-[#68635B] focus:border-[#D4AF37]/60"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                    <p className="max-w-xs text-xs leading-6 text-[#777168]">
                      Please provide accurate details so your enquiry can
                      be understood clearly.
                    </p>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F1CB7E] px-7 py-4 text-sm font-bold text-black transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(212,175,55,0.2)]"
                    >
                      Submit Message
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactForm;
