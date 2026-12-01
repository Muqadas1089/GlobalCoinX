
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  UserPlus,
  ArrowRight,
  Eye,
  EyeOff,
  UserRound,
  Check,
  X,
} from "lucide-react";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

  const passwordChecks = [
    { label: "At least 8 characters", valid: password.length >= 8 },
    { label: "One uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "One lowercase letter", valid: /[a-z]/.test(password) },
    { label: "One number", valid: /[0-9]/.test(password) },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const strength = passwordChecks.filter((check) => check.valid).length;

  const strengthLabel =
    strength <= 2 ? "Weak" : strength <= 4 ? "Medium" : "Strong";

  const strengthColor =
    strength <= 2
      ? "bg-[#E05A5A]"
      : strength <= 4
      ? "bg-[#F4A62A]"
      : "bg-[#3DCF8E]";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] px-4 py-12">
      <div className="w-full max-w-md">

        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2">
            <div
              ref={coinRef}
              className="relative flex h-11 w-11 items-center justify-center rounded-full will-change-transform [transform-style:preserve-3d]"
            >
              <div className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-[#F1CB7E] bg-gradient-to-br from-[#F1CB7E] via-[#D4AF37] to-[#8C6417] shadow-[0_0_18px_rgba(212,175,55,0.2)] [backface-visibility:hidden]">
                <span className="text-2xl font-black text-black">G</span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-[#F1CB7E] bg-gradient-to-br from-[#8C6417] via-[#D4AF37] to-[#F1CB7E] [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <span className="text-2xl font-black text-black">G</span>
              </div>
            </div>

            <span className="text-2xl font-bold text-main-text">
              Global<span className="text-gold">CoinX</span>
            </span>
          </Link>

          <p className="mt-3 text-sm text-muted">
            Join the GlobalCoinX community.
          </p>
        </div>

        <div className="rounded-2xl border border-gold/30 bg-[#121212] p-6 shadow-[0_0_35px_rgba(212,175,55,0.06)] sm:p-8">

          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gradient-to-br from-[#D4AF37]/20 to-[#8C6417]/10 shadow-[0_0_20px_rgba(212,175,55,0.1)]">
              <UserRound size={30} className="text-[#F1CB7E]" strokeWidth={1.7} />
            </div>

            <h1 className="text-2xl font-bold text-main-text">
              Create Account
            </h1>

            <p className="mt-2 text-sm text-muted">
              Enter your details to get started
            </p>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >

            <div>
              <label className="mb-2 block text-sm font-medium text-main-text">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                required
                autoComplete="name"
                className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] px-4 py-3 text-sm text-main-text outline-none transition placeholder:text-muted/60 focus:border-gold/70 focus:ring-1 focus:ring-gold/30"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-main-text">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] px-4 py-3 text-sm text-main-text outline-none transition placeholder:text-muted/60 focus:border-gold/70 focus:ring-1 focus:ring-gold/30"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-main-text">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] px-4 py-3 pr-12 text-sm text-main-text outline-none transition placeholder:text-muted/60 focus:border-gold/70 focus:ring-1 focus:ring-gold/30"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-gold"
                >
                  {showPassword ? <Eye size={19} /> : <EyeOff size={19} />}
                </button>
              </div>

              {password.length > 0 && (
                <div className="mt-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs text-muted">
                      Password Strength
                    </span>

                    <span
                      className={`text-xs font-semibold ${
                        strength <= 2
                          ? "text-[#E05A5A]"
                          : strength <= 4
                          ? "text-[#F4A62A]"
                          : "text-[#3DCF8E]"
                      }`}
                    >
                      {strengthLabel}
                    </span>
                  </div>

                  <div className="flex gap-1.5">
                    {passwordChecks.map((check) => (
                      <div
                        key={check.label}
                        className={`h-1.5 flex-1 rounded-full ${
                          check.valid ? strengthColor : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {passwordChecks.map((check) => (
                      <div
                        key={check.label}
                        className="flex items-center gap-1.5"
                      >
                        {check.valid ? (
                          <Check size={13} className="text-[#3DCF8E]" />
                        ) : (
                          <X size={13} className="text-muted" />
                        )}

                        <span
                          className={`text-[11px] ${
                            check.valid ? "text-[#3DCF8E]" : "text-muted"
                          }`}
                        >
                          {check.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-main-text">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] px-4 py-3 pr-12 text-sm text-main-text outline-none transition placeholder:text-muted/60 focus:border-gold/70 focus:ring-1 focus:ring-gold/30"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-gold"
                >
                  {showConfirmPassword ? (
                    <Eye size={19} />
                  ) : (
                    <EyeOff size={19} />
                  )}
                </button>
              </div>

              {confirmPassword.length > 0 && (
                <p
                  className={`mt-2 text-xs ${
                    password === confirmPassword
                      ? "text-[#3DCF8E]"
                      : "text-[#E05A5A]"
                  }`}
                >
                  {password === confirmPassword
                    ? "Passwords match"
                    : "Passwords do not match"}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F1CB7E] via-gold to-[#E7B83F] py-3 font-bold text-black shadow-[0_0_15px_rgba(212,175,55,0.15)] transition hover:brightness-110"
            >
              Create Account
              <ArrowRight size={18} />
            </button>

          </form>

          <div className="mt-7 border-t border-white/10 pt-6 text-center">
            <p className="text-sm text-muted">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-gold transition hover:text-[#F1CB7E]"
              >
                Login
              </Link>
            </p>
          </div>

        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm text-muted transition hover:text-gold"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Signup;
