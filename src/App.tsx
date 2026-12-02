
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./pages/homepage";
import About from "./pages/about";
import Packages from "./pages/packages";
import Faq from "./pages/faq";
import Contact from "./pages/contact";

import Login from "./loginPages/login";
import Signup from "./loginPages/signup";

import MemberLayout from "./member/MemberLayout";
import Dashboard from "./member/Dashboard";
import Team from "./member/Team";
import Referrals from "./member/Referrals";
import Wallet from "./member/Wallet";
import Profile from "./member/Profile";

import AdminLayout from "../src/adminDashboard/AdminLayout";
import AdminOverview from "../src/adminDashboard/AdminOverview";
import {
  UsersManagement,
  ReferralsManagement,
  PackagesManagement,
  KycManagement,
  AuditLogsManagement,
  AdminSettings,
} from "../src/adminDashboard/AdminPages";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        }
      />

      <Route
        path="/about"
        element={
          <>
            <Navbar />
            <About />
            <Footer />
          </>
        }
      />

      <Route
        path="/packages"
        element={
          <>
            <Navbar />
            <Packages />
            <Footer />
          </>
        }
      />

      <Route
        path="/faq"
        element={
          <>
            <Navbar />
            <Faq />
            <Footer />
          </>
        }
      />

      <Route
        path="/contact"
        element={
          <>
            <Navbar />
            <Contact />
            <Footer />
          </>
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/app" element={<MemberLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="team" element={<Team />} />
        <Route path="referrals" element={<Referrals />} />
        <Route path="wallet" element={<Wallet />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<UsersManagement />} />
        <Route path="referrals" element={<ReferralsManagement />} />
        <Route path="packages" element={<PackagesManagement />} />
        <Route path="kyc" element={<KycManagement />} />
        <Route path="audit-logs" element={<AuditLogsManagement />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}

export default App;
