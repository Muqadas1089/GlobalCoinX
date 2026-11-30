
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
  return (
    <footer className="mt-20 border-t border-gold/40 bg-[#050505]">

      {/* Footer Main */}
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-12">

        {/* Brand */}
        <div className="lg:col-span-2">

          <Link to="/" className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold bg-gradient-to-br from-[#F1CB7E] to-gold">
              <span className="text-2xl font-black text-black">G</span>
            </div>

            <span className="text-2xl font-bold text-main-text">
              Global<span className="text-gold">CoinX</span>
            </span>
          </Link>

          <p className="mt-6 max-w-md text-sm leading-8 text-muted">
            Together Towards a Golden Future. Explore a connected
            digital platform for managing your account, referral
            network and wallet information.
          </p>

          <div className="mt-7 flex flex-wrap gap-5">
            <div className="flex items-center gap-2 text-xs text-muted">
              <ShieldCheck size={17} className="text-gold" />
              Secure Platform
            </div>

            <div className="flex items-center gap-2 text-xs text-muted">
              <Users size={17} className="text-gold" />
              Global Community
            </div>

            <div className="flex items-center gap-2 text-xs text-muted">
              <Headphones size={17} className="text-gold" />
              Support
            </div>
          </div>

        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-base font-semibold text-gold">
            Quick Links
          </h3>

          <div className="mt-6 flex flex-col gap-4 text-sm text-muted">
            <Link to="/" className="transition hover:translate-x-1 hover:text-gold">
              Home
            </Link>
            <Link to="/about" className="transition hover:translate-x-1 hover:text-gold">
              About Us
            </Link>
            <Link to="/packages" className="transition hover:translate-x-1 hover:text-gold">
              Packages
            </Link>
            <Link to="/faq" className="transition hover:translate-x-1 hover:text-gold">
              FAQ
            </Link>
            <Link to="/contact" className="transition hover:translate-x-1 hover:text-gold">
              Contact
            </Link>
          </div>
        </div>

        {/* Account & Legal */}
        <div>
          <h3 className="text-base font-semibold text-gold">
            Account & Legal
          </h3>

          <div className="mt-6 flex flex-col gap-4 text-sm text-muted">
            <Link to="/login" className="transition hover:text-gold">
              Login
            </Link>
            <Link to="/signup" className="transition hover:text-gold">
              Create Account
            </Link>
            <Link to="/terms" className="transition hover:text-gold">
              Terms & Conditions
            </Link>
            <Link to="/privacy" className="transition hover:text-gold">
              Privacy Policy
            </Link>
          </div>
        </div>

      </div>

      {/* Contact & Disclosure */}
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">

        <div className="flex flex-col gap-5 rounded-2xl border border-gold/20 bg-[#121212] p-6 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-gold/30 bg-gold/10 p-3 text-gold">
              <Mail size={21} />
            </div>

            <div>
              <p className="text-sm font-semibold text-main-text">
                Need Assistance?
              </p>
              <p className="mt-1 text-xs text-muted">
                Get in touch with our support team.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-black"
          >
            Contact Us
            <ArrowUpRight size={17} />
          </Link>

        </div>

        <div className="mt-6 flex gap-3 rounded-xl border border-white/10 bg-[#0D0D0D] p-5">
          <ShieldCheck className="mt-1 shrink-0 text-gold" size={20} />

          <p className="text-xs leading-6 text-muted">
            GlobalCoinX platform information is provided for
            transparency and account management. Referral activity
            does not guarantee earnings. Deposits, withdrawals,
            commissions and package purchases remain subject to
            applicable legal and compliance approvals.
          </p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="mt-12 border-t border-gold/20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-7 text-center sm:flex-row sm:text-left lg:px-12">

          <p className="text-xs text-muted">
            © {new Date().getFullYear()} GlobalCoinX. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-muted">
            <Globe size={15} className="text-gold" />
            Together Towards a Golden Future
          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
