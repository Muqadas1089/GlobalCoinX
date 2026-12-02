
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Globe,
  Mail,
  ArrowUpRight,
  Headphones,
  Users,
} from "lucide-react";

function Footer() {
  const coinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const coin = coinRef.current;

    if (!coin) return;

    const animation = coin.animate(
      [
        { transform: "rotateY(0deg)" },
        { transform: "rotateY(360deg)" },
      ],
      {
        duration: 5000,
        iterations: Infinity,
        easing: "linear",
      }
    );

    return () => animation.cancel();
  }, []);

  return (
    <footer className="relative mt-8 overflow-hidden border-t border-[#D4AF37]/30 bg-[#050505] sm:mt-10">

      <div className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#9A6B24]/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-60 w-96 -translate-x-1/2 rounded-full bg-[#D4AF37]/5 blur-[100px]" />

      {/* Footer Main */}
      <div className="relative mx-auto grid max-w-[1400px] gap-8 px-6 py-12 sm:gap-10 sm:py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-12 lg:py-16">

        {/* Brand */}
        <div className="lg:col-span-2">

          <Link to="/" className="group inline-flex items-center gap-3">

            <div
              ref={coinRef}
              className="relative flex h-12 w-12 items-center justify-center rounded-full [transform-style:preserve-3d] drop-shadow-[0_0_12px_rgba(212,175,55,0.3)]"
            >
              {/* Front Side */}
              <div className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-[#F1CB7E] bg-gradient-to-br from-[#FFF0B8] via-[#D4AF37] to-[#8A6415] [backface-visibility:hidden]">
                <span className="text-2xl font-black text-[#171006]">G</span>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-[#F1CB7E] bg-gradient-to-br from-[#FFF0B8] via-[#D4AF37] to-[#8A6415] [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <span className="text-2xl font-black text-[#171006]">G</span>
              </div>
            </div>

            <span className="text-2xl font-bold tracking-wide text-[#F5F0E6] transition-colors duration-300 group-hover:text-[#F1CB7E]">
              Global<span className="bg-gradient-to-r from-[#F1CB7E] via-[#D4AF37] to-[#B8860B] bg-clip-text text-transparent">CoinX</span>
            </span>

          </Link>

          <p className="mt-6 max-w-md text-sm leading-8 text-[#AAA397]">
            Together Towards a Golden Future. Explore a connected
            digital platform for managing your account, referral
            network and wallet information.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">

            <div className="flex items-center gap-2 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-4 py-2 text-xs text-[#C7BFAE] transition-all duration-300 hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10 hover:text-[#F1CB7E]">
              <ShieldCheck size={16} className="text-[#D4AF37]" />
              Secure Platform
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-4 py-2 text-xs text-[#C7BFAE] transition-all duration-300 hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10 hover:text-[#F1CB7E]">
              <Users size={16} className="text-[#D4AF37]" />
              Global Community
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-4 py-2 text-xs text-[#C7BFAE] transition-all duration-300 hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10 hover:text-[#F1CB7E]">
              <Headphones size={16} className="text-[#D4AF37]" />
              Support
            </div>

          </div>

        </div>

        {/* Quick Links */}
        <div>
          <h3 className="relative inline-block text-base font-semibold text-[#F1CB7E]">
            Quick Links
            <span className="absolute -bottom-2 left-0 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#F1CB7E] to-transparent" />
          </h3>

          <div className="mt-8 flex flex-col gap-4 text-sm text-[#AAA397]">
            <Link to="/" className="group flex items-center gap-2 transition-all duration-300 hover:translate-x-2 hover:text-[#F1CB7E]">
              <ArrowUpRight size={14} className="text-[#D4AF37] opacity-0 transition-all duration-300 group-hover:opacity-100" />
              Home
            </Link>

            <Link to="/about" className="group flex items-center gap-2 transition-all duration-300 hover:translate-x-2 hover:text-[#F1CB7E]">
              <ArrowUpRight size={14} className="text-[#D4AF37] opacity-0 transition-all duration-300 group-hover:opacity-100" />
              About Us
            </Link>

            <Link to="/packages" className="group flex items-center gap-2 transition-all duration-300 hover:translate-x-2 hover:text-[#F1CB7E]">
              <ArrowUpRight size={14} className="text-[#D4AF37] opacity-0 transition-all duration-300 group-hover:opacity-100" />
              Packages
            </Link>

            <Link to="/faq" className="group flex items-center gap-2 transition-all duration-300 hover:translate-x-2 hover:text-[#F1CB7E]">
              <ArrowUpRight size={14} className="text-[#D4AF37] opacity-0 transition-all duration-300 group-hover:opacity-100" />
              FAQ
            </Link>

            <Link to="/contact" className="group flex items-center gap-2 transition-all duration-300 hover:translate-x-2 hover:text-[#F1CB7E]">
              <ArrowUpRight size={14} className="text-[#D4AF37] opacity-0 transition-all duration-300 group-hover:opacity-100" />
              Contact
            </Link>
          </div>
        </div>

        {/* Account & Legal */}
        <div>
          <h3 className="relative inline-block text-base font-semibold text-[#F1CB7E]">
            Account & Legal
            <span className="absolute -bottom-2 left-0 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#F1CB7E] to-transparent" />
          </h3>

          <div className="mt-8 flex flex-col gap-4 text-sm text-[#AAA397]">
            <Link to="/login" className="transition-all duration-300 hover:translate-x-2 hover:text-[#F1CB7E]">
              Login
            </Link>

            <Link to="/signup" className="transition-all duration-300 hover:translate-x-2 hover:text-[#F1CB7E]">
              Create Account
            </Link>

            <Link to="/terms" className="transition-all duration-300 hover:translate-x-2 hover:text-[#F1CB7E]">
              Terms & Conditions
            </Link>

            <Link to="/privacy" className="transition-all duration-300 hover:translate-x-2 hover:text-[#F1CB7E]">
              Privacy Policy
            </Link>
          </div>
        </div>

      </div>

      {/* Contact & Disclosure */}
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">

        <div className="group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#17140D] via-[#121212] to-[#0D0D0D] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.3)] transition-all duration-500 hover:border-[#D4AF37]/50 sm:flex-row sm:items-center sm:justify-between">

          <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-[#D4AF37]/10 blur-[70px] transition-all duration-500 group-hover:bg-[#D4AF37]/20" />

          <div className="relative flex items-center gap-3">
            <div className="rounded-xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 p-3 text-[#F1CB7E] shadow-[0_0_20px_rgba(212,175,55,0.1)]">
              <Mail size={21} />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#F5F0E6]">
                Need Assistance?
              </p>
              <p className="mt-1 text-xs text-[#AAA397]">
                Get in touch with our support team.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="relative inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/70 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] px-6 py-3 text-sm font-bold text-[#100D05] shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
          >
            Contact Us
            <ArrowUpRight size={17} />
          </Link>

        </div>

        <div className="mt-6 flex gap-3 rounded-xl border border-[#D4AF37]/15 bg-gradient-to-r from-[#17140D] to-[#0D0D0D] p-5 transition-colors duration-300 hover:border-[#D4AF37]/30">
          <ShieldCheck className="mt-1 shrink-0 text-[#D4AF37]" size={20} />

          <p className="text-xs leading-6 text-[#AAA397]">
            GlobalCoinX platform information is provided for
            transparency and account management. Referral activity
            does not guarantee earnings. Deposits, withdrawals,
            commissions and package purchases remain subject to
            applicable legal and compliance approvals.
          </p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="relative mt-12 border-t border-[#D4AF37]/20 bg-gradient-to-r from-[#080808] via-[#100E09] to-[#080808]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-7 text-center sm:flex-row sm:text-left lg:px-12">

          <p className="text-xs text-[#AAA397]">
            © {new Date().getFullYear()} GlobalCoinX. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-[#C7BFAE]">
            <Globe size={15} className="text-[#D4AF37]" />
            Together Towards a Golden Future
          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
