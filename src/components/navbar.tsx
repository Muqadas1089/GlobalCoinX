
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Packages", path: "/packages" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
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
        duration: 3000,
        iterations: Infinity,
        easing: "linear",
      }
    );

    return () => animation.cancel();
  }, []);

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition duration-200 ${
      isActive ? "text-gold" : "text-main-text hover:text-gold"
    }`;

  return (
    <header className="relative z-50 mx-auto mt-2 w-[calc(100%-16px)] max-w-[1400px] rounded-2xl border border-gold/80 bg-[#050505] shadow-[0_0_18px_rgba(212,175,55,0.08)]">

      <nav className="flex min-h-[70px] items-center justify-between gap-5 px-5 py-3 sm:px-8 lg:px-10">

        {/* Brand Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2">

          <div
            ref={coinRef}
            className="relative flex h-10 w-10 items-center justify-center rounded-full will-change-transform [transform-style:preserve-3d]"
          >
            {/* Front Side */}
            <div className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-[#F1CB7E] bg-gradient-to-br from-[#F1CB7E] via-[#D4AF37] to-[#8C6417] shadow-[inset_0_0_5px_rgba(0,0,0,0.4),0_0_12px_rgba(212,175,55,0.3)] [backface-visibility:hidden]">
              <span className="text-2xl font-black text-black">G</span>
            </div>

            {/* Back Side */}
            <div className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-[#F1CB7E] bg-gradient-to-br from-[#8C6417] via-[#D4AF37] to-[#F1CB7E] shadow-[inset_0_0_5px_rgba(0,0,0,0.4),0_0_12px_rgba(212,175,55,0.3)] [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <span className="text-2xl font-black text-black">G</span>
            </div>
          </div>

          <span className="text-xl font-bold tracking-tight text-main-text sm:text-2xl">
            Global<span className="text-gold">CoinX</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          <Link
            to="/login"
            className="rounded-full border border-gold/80 px-6 py-2.5 text-sm font-semibold text-main-text transition hover:bg-gold/10 hover:text-gold"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="rounded-full bg-gradient-to-r from-[#F1CB7E] via-gold to-[#E7B83F] px-6 py-2.5 text-sm font-bold text-black shadow-[0_0_12px_rgba(212,175,55,0.2)] transition hover:brightness-110"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="rounded-lg border border-gold/40 p-2 text-gold lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-gold/20 px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            <div className="flex gap-3 border-t border-white/10 pt-5 sm:hidden">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-full border border-gold px-5 py-3 text-center text-sm font-semibold text-gold"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-full bg-gold px-5 py-3 text-center text-sm font-bold text-black"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}

    </header>
  );
}

export default Navbar;
