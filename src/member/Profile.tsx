
import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  LockKeyhole,
  Pencil,
  Save,
  X,
  CalendarDays,
  BadgeCheck,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
} from "lucide-react";

function Profile() {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("Member Name");
  const [email, setEmail] = useState("member@example.com");
  const [phone, setPhone] = useState("+92 300 0000000");
  const [country, setCountry] = useState("Pakistan");

  const [originalValues, setOriginalValues] = useState({
    name: "Member Name",
    email: "member@example.com",
    phone: "+92 300 0000000",
    country: "Pakistan",
  });

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleEdit = () => {
    setOriginalValues({ name, email, phone, country });
    setEditing(true);
  };

  const handleCancel = () => {
    setName(originalValues.name);
    setEmail(originalValues.email);
    setPhone(originalValues.phone);
    setCountry(originalValues.country);
    setEditing(false);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setOriginalValues({ name, email, phone, country });
    setEditing(false);
  };

  const handlePasswordChange = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordMessage("");

    if (newPassword.length < 8) {
      setPasswordError("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirm password do not match.");
      return;
    }

    setPasswordMessage(
      "Password form validated. Password changes are not connected in this frontend preview."
    );

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const closePasswordForm = () => {
    setShowPasswordForm(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
    setPasswordMessage("");
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <p className="mb-2 text-sm text-[#9A9488]">Account Management</p>
        <h1 className="text-2xl font-bold text-[#F5F0E6] sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-[#9A9488]">
          View and manage your personal account information.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#121212]">
        <div className="h-32 bg-gradient-to-r from-[#3A2C0C] via-[#8C6417] to-[#1A1A1A]" />

        <div className="flex flex-col gap-5 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="-mt-12 flex items-end gap-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-[#121212] bg-gradient-to-br from-[#F1CB7E] to-[#8C6417] text-black shadow-lg">
              <UserRound size={42} />
            </div>

            <div className="pb-1">
              <h2 className="text-xl font-bold text-[#F5F0E6]">
                {name || "Member Name"}
              </h2>
              <p className="mt-1 text-sm text-[#9A9488]">
                GlobalCoinX Member
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-[#F4A62A]/20 bg-[#F4A62A]/10 px-3 py-2 text-xs text-[#F4A62A] sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-[#F4A62A]" />
            Demo Account Status
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="space-y-5 xl:col-span-2">
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-[#F5F0E6]">
                  Personal Information
                </h2>
                <p className="mt-1 text-xs text-[#9A9488]">
                  Your basic account details
                </p>
              </div>

              {!editing ? (
                <button
                  type="button"
                  onClick={handleEdit}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2.5 text-sm font-medium text-[#F1CB7E] transition hover:bg-[#D4AF37]/20"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-[#9A9488] transition hover:border-red-400/40 hover:text-red-400"
                >
                  <X size={16} />
                  Cancel
                </button>
              )}
            </div>

            <form onSubmit={handleSave}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#9A9488]">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserRound
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9488]"
                    />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={!editing}
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] py-3 pl-10 pr-4 text-sm text-[#F5F0E6] outline-none transition placeholder:text-[#9A9488] focus:border-[#D4AF37]/50 disabled:opacity-70"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#9A9488]">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9488]"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={!editing}
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] py-3 pl-10 pr-4 text-sm text-[#F5F0E6] outline-none transition focus:border-[#D4AF37]/50 disabled:opacity-70"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#9A9488]">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9488]"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={!editing}
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] py-3 pl-10 pr-4 text-sm text-[#F5F0E6] outline-none transition focus:border-[#D4AF37]/50 disabled:opacity-70"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#9A9488]">
                    Country
                  </label>
                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9488]"
                    />
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      disabled={!editing}
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] py-3 pl-10 pr-4 text-sm text-[#F5F0E6] outline-none transition focus:border-[#D4AF37]/50 disabled:opacity-70"
                    />
                  </div>
                </div>
              </div>

              {editing && (
                <button
                  type="submit"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F1CB7E] to-[#D4AF37] px-5 py-3 text-sm font-bold text-black transition hover:brightness-110 sm:w-auto"
                >
                  <Save size={17} />
                  Save Changes
                </button>
              )}
            </form>

            <p className="mt-4 text-xs text-[#9A9488]">
              Frontend preview: profile changes are not permanently saved.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#F1CB7E]">
                <ShieldCheck size={21} />
              </div>
              <div>
                <h2 className="font-semibold text-[#F5F0E6]">
                  Account Security
                </h2>
                <p className="mt-1 text-xs text-[#9A9488]">
                  Security overview
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-[#9A9488]" />
                  <div>
                    <p className="text-sm text-[#F5F0E6]">Email Address</p>
                    <p className="mt-1 text-xs text-[#9A9488]">
                      Email verification status
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#F4A62A]/10 px-3 py-1 text-xs text-[#F4A62A]">
                  Pending · Demo
                </span>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <LockKeyhole size={18} className="text-[#9A9488]" />
                  <div>
                    <p className="text-sm text-[#F5F0E6]">Password</p>
                    <p className="mt-1 text-xs text-[#9A9488]">
                      Manage your password
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordForm((previous) => !previous);
                    setPasswordError("");
                    setPasswordMessage("");
                  }}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-2 text-xs font-medium text-[#F1CB7E] transition hover:bg-[#D4AF37]/20"
                >
                  <KeyRound size={15} />
                  {showPasswordForm ? "Close Form" : "Change Password"}
                </button>
              </div>

              {showPasswordForm && (
                <form
                  onSubmit={handlePasswordChange}
                  className="space-y-4 rounded-xl border border-[#D4AF37]/20 bg-[#1A1A1A] p-4"
                >
                  <div>
                    <label className="mb-2 block text-xs font-medium text-[#9A9488]">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                        placeholder="Enter current password"
                        className="w-full rounded-xl border border-white/10 bg-[#121212] px-4 py-3 pr-12 text-sm text-[#F5F0E6] outline-none transition placeholder:text-[#716B60] focus:border-[#D4AF37]/50"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowCurrentPassword((previous) => !previous)
                        }
                        aria-label="Toggle current password visibility"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A9488] hover:text-[#F1CB7E]"
                      >
                        {showCurrentPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium text-[#9A9488]">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        minLength={8}
                        placeholder="Minimum 8 characters"
                        className="w-full rounded-xl border border-white/10 bg-[#121212] px-4 py-3 pr-12 text-sm text-[#F5F0E6] outline-none transition placeholder:text-[#716B60] focus:border-[#D4AF37]/50"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowNewPassword((previous) => !previous)
                        }
                        aria-label="Toggle new password visibility"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A9488] hover:text-[#F1CB7E]"
                      >
                        {showNewPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium text-[#9A9488]">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        minLength={8}
                        placeholder="Confirm your new password"
                        className="w-full rounded-xl border border-white/10 bg-[#121212] px-4 py-3 pr-12 text-sm text-[#F5F0E6] outline-none transition placeholder:text-[#716B60] focus:border-[#D4AF37]/50"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword((previous) => !previous)
                        }
                        aria-label="Toggle confirm password visibility"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A9488] hover:text-[#F1CB7E]"
                      >
                        {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    </div>
                  </div>

                  {passwordError && (
                    <p className="rounded-lg border border-[#E05A5A]/20 bg-[#E05A5A]/10 p-3 text-xs text-[#E05A5A]">
                      {passwordError}
                    </p>
                  )}

                  {passwordMessage && (
                    <p className="rounded-lg border border-[#F4A62A]/20 bg-[#F4A62A]/10 p-3 text-xs leading-5 text-[#F4A62A]">
                      {passwordMessage}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F1CB7E] to-[#D4AF37] px-4 py-3 text-sm font-bold text-black transition hover:brightness-110"
                    >
                      <Save size={16} />
                      Validate Password Form
                    </button>

                    <button
                      type="button"
                      onClick={closePasswordForm}
                      className="rounded-xl border border-white/10 px-4 py-3 text-sm text-[#9A9488] transition hover:border-red-400/40 hover:text-red-400"
                    >
                      Cancel
                    </button>
                  </div>

                  <p className="text-xs leading-5 text-[#9A9488]">
                    Frontend preview only. Your password will not be changed.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
            <h2 className="mb-5 text-lg font-semibold text-[#F5F0E6]">
              Account Details
            </h2>

            <div className="space-y-5">
              <div>
                <p className="text-xs text-[#9A9488]">Member ID</p>
                <p className="mt-1 text-sm font-semibold text-[#F1CB7E]">
                  GCX-DEMO-001
                </p>
              </div>

              <div>
                <p className="text-xs text-[#9A9488]">Account Role</p>
                <p className="mt-1 text-sm text-[#F5F0E6]">Member</p>
              </div>

              <div>
                <p className="text-xs text-[#9A9488]">Account Created</p>
                <div className="mt-1 flex items-center gap-2 text-sm text-[#F5F0E6]">
                  <CalendarDays size={16} className="text-[#D4AF37]" />
                  Sample Date
                </div>
              </div>

              <div>
                <p className="text-xs text-[#9A9488]">KYC Status</p>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#F4A62A]/10 px-3 py-1.5 text-xs text-[#F4A62A]">
                  <BadgeCheck size={15} />
                  Not Verified · Demo
                </div>
                <p className="mt-2 text-xs leading-5 text-[#9A9488]">
                  Verification status is shown as a frontend preview.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#1A1A1A] to-[#101010] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#F1CB7E]">
              <ShieldCheck size={22} />
            </div>

            <h3 className="mt-4 font-semibold text-[#F5F0E6]">
              Your Account Matters
            </h3>

            <p className="mt-2 text-xs leading-5 text-[#9A9488]">
              Keep your profile information accurate and protect your account
              credentials.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#F1CB7E]">
                <LogOut size={19} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F5F0E6]">
                  Account Logout
                </h3>
                <p className="mt-1 text-xs text-[#9A9488]">
                  Logout option is available in the account menu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs text-[#9A9488]">
        All profile details on this page are frontend demo values.
      </p>
    </div>
  );
}

export default Profile;
