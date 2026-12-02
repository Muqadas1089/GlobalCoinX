
import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Network,
  Wallet,
  UserRound,
  Menu,
  X,
  Bell,
  ChevronDown,
  Globe,
  Settings,
  Check,
  CheckCheck,
  Trash2,
  Circle,
  LogOut,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    path: "/app/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Team",
    path: "/app/team",
    icon: Users,
  },
  {
    name: "Referrals",
    path: "/app/referrals",
    icon: Network,
  },
  {
    name: "Wallet",
    path: "/app/wallet",
    icon: Wallet,
  },
  {
    name: "My Profile",
    path: "/app/profile",
    icon: UserRound,
  },
];

function MemberLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Welcome to GlobalCoinX",
      message: "Welcome to your member portal.",
      time: "Just now",
      read: false,
    },
    {
      id: 2,
      title: "Profile reminder",
      message: "Complete your profile information.",
      time: "1 hour ago",
      read: false,
    },
    {
      id: 3,
      title: "Account overview",
      message: "You can manage your account from this dashboard.",
      time: "Yesterday",
      read: true,
    },
  ]);

  const coinRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  useEffect(() => {
    let frameId = 0;
    const startTime = performance.now();

    const animateCoin = (time: number) => {
      if (coinRef.current) {
        const rotation = (((time - startTime) % 3000) / 3000) * 360;
        coinRef.current.style.transform = `rotateY(${rotation}deg)`;
      }

      frameId = requestAnimationFrame(animateCoin);
    };

    frameId = requestAnimationFrame(animateCoin);

    return () => cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (accountRef.current && !accountRef.current.contains(target)) {
        setAccountOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(target)
      ) {
        setNotificationsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAccountOpen(false);
        setNotificationsOpen(false);
        setSidebarOpen(false);
        setLogoutConfirm(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleAccount = () => {
    setAccountOpen((previous) => !previous);
    setNotificationsOpen(false);
  };

  const toggleNotifications = () => {
    setNotificationsOpen((previous) => !previous);
    setAccountOpen(false);
  };

  const markAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const removeNotification = (id: number) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <div className="flex min-h-screen bg-[#050505] text-[#F5F0E6]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#D4AF37]/20 bg-[#101010] transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <NavLink
            to="/app/dashboard"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="h-10 w-10 shrink-0 [perspective:600px]">
              <div
                ref={coinRef}
                className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-[#F1CB7E] bg-gradient-to-br from-[#F1CB7E] via-[#D4AF37] to-[#8C6417] shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                <span className="absolute flex h-full w-full items-center justify-center rounded-full text-2xl font-black text-black [backface-visibility:hidden]">
                  G
                </span>

                <span className="absolute flex h-full w-full items-center justify-center rounded-full text-2xl font-black text-black [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  G
                </span>
              </div>
            </div>

            <span className="text-xl font-bold">
              Global<span className="text-[#D4AF37]">CoinX</span>
            </span>
          </NavLink>

          <button
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="text-[#9A9488] hover:text-[#D4AF37] lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-6 py-7">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[2px] text-[#9A9488]">
            Member Portal
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "border border-[#D4AF37]/30 bg-gradient-to-r from-[#D4AF37]/20 to-transparent text-[#F1CB7E] shadow-[inset_3px_0_0_#D4AF37]"
                        : "text-[#9A9488] hover:bg-white/5 hover:text-[#F5F0E6]"
                    }`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-6">
          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-[#F1CB7E]">
              <Globe size={17} />
              <span className="text-xs font-semibold">GlobalCoinX</span>
            </div>

            <p className="text-xs leading-5 text-[#9A9488]">
              Your member portal for account and community management.
            </p>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1 lg:ml-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#050505]/90 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="text-[#F5F0E6] hover:text-[#D4AF37] lg:hidden"
            >
              <Menu size={24} />
            </button>

            <div>
              <h1 className="text-lg font-semibold text-[#F5F0E6]">
                Member Portal
              </h1>
              <p className="hidden text-xs text-[#9A9488] sm:block">
                Manage your GlobalCoinX account
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <NavLink
              to="/admin"
              className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#D4AF37]/15 to-[#8C6417]/10 px-3 py-2.5 text-xs font-semibold text-[#F1CB7E] shadow-[0_0_15px_rgba(212,175,55,0.08)] transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/20 sm:px-4 sm:text-sm"
            >
              <ShieldCheck size={17} />
              <span>Admin Panel</span>
            </NavLink>

            <div ref={notificationRef} className="relative">
              <button
                type="button"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={toggleNotifications}
                className={`relative rounded-full border bg-[#121212] p-2.5 transition ${
                  notificationsOpen
                    ? "border-[#D4AF37]/60 text-[#F1CB7E]"
                    : "border-white/10 text-[#9A9488] hover:border-[#D4AF37]/40 hover:text-[#F1CB7E]"
                }`}
              >
                <Bell size={19} />

                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#050505] bg-[#D4AF37] px-1 text-[10px] font-bold text-black">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-14 z-50 w-[min(350px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#111111] shadow-[0_15px_50px_rgba(0,0,0,0.6)]">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F0E6]">
                        Notifications
                      </h3>
                      <p className="mt-1 text-xs text-[#9A9488]">
                        {unreadCount} unread notifications
                      </p>
                    </div>

                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="flex items-center gap-1 text-xs font-medium text-[#D4AF37] transition hover:text-[#F1CB7E]"
                      >
                        <CheckCheck size={15} />
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`group border-b border-white/5 px-4 py-4 transition hover:bg-white/[0.03] ${
                            !notification.read ? "bg-[#D4AF37]/[0.04]" : ""
                          }`}
                        >
                          <div className="flex gap-3">
                            <div className="mt-1">
                              {!notification.read ? (
                                <Circle
                                  size={9}
                                  className="fill-[#D4AF37] text-[#D4AF37]"
                                />
                              ) : (
                                <Check
                                  size={14}
                                  className="text-[#6F6A60]"
                                />
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-[#F5F0E6]">
                                {notification.title}
                              </p>

                              <p className="mt-1 text-xs leading-5 text-[#9A9488]">
                                {notification.message}
                              </p>

                              <p className="mt-2 text-[10px] text-[#716B60]">
                                {notification.time}
                              </p>

                              <div className="mt-3 flex items-center gap-4">
                                {!notification.read && (
                                  <button
                                    onClick={() => markAsRead(notification.id)}
                                    className="text-[11px] font-medium text-[#D4AF37] hover:text-[#F1CB7E]"
                                  >
                                    Mark as read
                                  </button>
                                )}

                                <button
                                  onClick={() =>
                                    removeNotification(notification.id)
                                  }
                                  className="flex items-center gap-1 text-[11px] text-[#9A9488] transition hover:text-red-400"
                                >
                                  <Trash2 size={12} />
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="px-5 py-10 text-center">
                        <Bell
                          size={28}
                          className="mx-auto mb-3 text-[#716B60]"
                        />
                        <p className="text-sm font-medium text-[#F5F0E6]">
                          No notifications
                        </p>
                        <p className="mt-1 text-xs text-[#9A9488]">
                          You're all caught up.
                        </p>
                      </div>
                    )}
                  </div>

                  {notifications.length > 0 && (
                    <div className="border-t border-white/10 p-3">
                      <button
                        onClick={clearNotifications}
                        className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium text-[#9A9488] transition hover:bg-white/5 hover:text-red-400"
                      >
                        <Trash2 size={14} />
                        Clear all notifications
                      </button>
                    </div>
                  )}

                  <div className="border-t border-white/5 px-4 py-2">
                    <p className="text-center text-[10px] text-[#716B60]">
                      Sample notifications · Frontend preview
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div ref={accountRef} className="relative">
              <button
                type="button"
                aria-label="My account menu"
                aria-expanded={accountOpen}
                onClick={toggleAccount}
                className={`flex items-center gap-2 rounded-full border bg-[#121212] p-1.5 pr-3 transition ${
                  accountOpen
                    ? "border-[#D4AF37]/60"
                    : "border-[#D4AF37]/20 hover:border-[#D4AF37]/50"
                }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#F1CB7E] to-[#8C6417] text-black">
                  <UserRound size={19} />
                </div>

                <span className="hidden text-sm font-medium text-[#F5F0E6] sm:block">
                  My Account
                </span>

                <ChevronDown
                  size={15}
                  className={`hidden text-[#9A9488] transition-transform duration-200 sm:block ${
                    accountOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-14 z-50 w-60 overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#111111] shadow-[0_15px_50px_rgba(0,0,0,0.6)]">
                  <div className="border-b border-white/10 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#F1CB7E] to-[#8C6417] text-black">
                        <UserRound size={21} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#F5F0E6]">
                          Member Account
                        </p>
                        <p className="text-xs text-[#9A9488]">
                          Member Portal
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-2">
                    <NavLink
                      to="/app/dashboard"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#C8C0B2] transition hover:bg-[#D4AF37]/10 hover:text-[#F1CB7E]"
                    >
                      <LayoutDashboard size={17} />
                      Dashboard
                    </NavLink>

                    <NavLink
                      to="/app/profile"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#C8C0B2] transition hover:bg-[#D4AF37]/10 hover:text-[#F1CB7E]"
                    >
                      <UserRound size={17} />
                      My Profile
                    </NavLink>

                    <NavLink
                      to="/app/profile"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#C8C0B2] transition hover:bg-[#D4AF37]/10 hover:text-[#F1CB7E]"
                    >
                      <Settings size={17} />
                      Account Settings
                    </NavLink>

                    <NavLink
                      to="/admin"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#F1CB7E] transition hover:bg-[#D4AF37]/10"
                    >
                      <ShieldCheck size={17} />
                      Admin Panel
                    </NavLink>
                  </div>

                  <div className="border-t border-white/10 p-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        setLogoutConfirm(true);
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>

                  <div className="border-t border-white/10 px-4 py-3">
                    <p className="text-[10px] leading-5 text-[#716B60]">
                      Frontend preview · Account actions are not connected.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-80px)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {logoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="w-full max-w-sm rounded-2xl border border-[#D4AF37]/25 bg-[#121212] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.7)]"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10 text-red-400">
              <AlertTriangle size={25} />
            </div>

            <h2
              id="logout-title"
              className="text-center text-lg font-semibold text-[#F5F0E6]"
            >
              Logout Confirmation
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-[#9A9488]">
              This is a frontend preview. Actual logout is not connected yet.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setLogoutConfirm(false)}
                className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-[#C8C0B2] transition hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => setLogoutConfirm(false)}
                className="flex-1 rounded-xl bg-[#D4AF37] px-4 py-3 text-sm font-semibold text-black transition hover:bg-[#F1CB7E]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MemberLayout;
