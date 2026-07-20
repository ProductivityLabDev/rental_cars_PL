import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthLayout } from "@/layouts/AuthLayout";
import { PortalLayout, ProtectedRoute, type NavItem } from "@/layouts/PortalLayout";

import Home from "@/pages/public/Home";
import About from "@/pages/public/About";
import Fleet from "@/pages/public/Fleet";
import VehicleDetail from "@/pages/public/VehicleDetail";
import Categories from "@/pages/public/Categories";
import Pricing from "@/pages/public/Pricing";
import Locations from "@/pages/public/Locations";
import Memberships from "@/pages/public/Memberships";
import Offers from "@/pages/public/Offers";
import Blog from "@/pages/public/Blog";
import BlogDetail from "@/pages/public/BlogDetail";
import FAQ from "@/pages/public/FAQ";
import Contact from "@/pages/public/Contact";
import Privacy from "@/pages/public/Privacy";
import Terms from "@/pages/public/Terms";
import NotFound from "@/pages/public/NotFound";

import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";
import OTP from "@/pages/auth/OTP";
import VerifyEmail from "@/pages/auth/VerifyEmail";
import SocialCallback from "@/pages/auth/SocialCallback";
import ProfileSetup from "@/pages/auth/ProfileSetup";

import BookingWizard from "@/pages/booking/BookingWizard";

import CustomerDashboard from "@/pages/customer/Dashboard";
import CustomerSearch from "@/pages/customer/Search";
import CustomerRentals from "@/pages/customer/Rentals";
import CustomerTracking from "@/pages/customer/Tracking";
import CustomerMembership from "@/pages/customer/Membership";
import CustomerWallet from "@/pages/customer/Wallet";
import CustomerPayments from "@/pages/customer/Payments";
import CustomerDocuments from "@/pages/customer/Documents";
import CustomerVerification from "@/pages/customer/Verification";
import CustomerContracts from "@/pages/customer/Contracts";
import CustomerNotifications from "@/pages/customer/Notifications";
import CustomerProfile from "@/pages/customer/Profile";
import CustomerSettings from "@/pages/customer/Settings";
import CustomerSupport from "@/pages/customer/Support";
import CustomerWishlist, { PublicWishlistPage } from "@/pages/customer/Wishlist";

import AgentDashboard from "@/pages/agent/Dashboard";
import AgentReservations from "@/pages/agent/Reservations";
import AgentVerification from "@/pages/agent/Verification";
import AgentHandover from "@/pages/agent/Handover";
import AgentReturn from "@/pages/agent/Return";
import AgentContracts from "@/pages/agent/Contracts";
import AgentPayments from "@/pages/agent/Payments";
import AgentCalendar from "@/pages/agent/Calendar";
import AgentReports from "@/pages/agent/Reports";
import AgentNotifications from "@/pages/agent/Notifications";

import FleetDashboard from "@/pages/fleet/Dashboard";
import FleetManagement from "@/pages/fleet/Management";
import FleetTracking from "@/pages/fleet/Tracking";
import FleetTrackingMap from "@/pages/fleet/TrackingMap";
import FleetMaintenance from "@/pages/fleet/Maintenance";
import FleetAvailability from "@/pages/fleet/Availability";
import FleetAnalytics from "@/pages/fleet/Analytics";
import FleetReports from "@/pages/fleet/Reports";

import AdminDashboard from "@/pages/admin/Dashboard";
import AdminBookings from "@/pages/admin/Bookings";
import AdminCustomers from "@/pages/admin/Customers";
import AdminVehicles from "@/pages/admin/Vehicles";
import AdminAgents from "@/pages/admin/Agents";
import AdminFleetManagers from "@/pages/admin/FleetManagers";
import AdminDrivers from "@/pages/admin/Drivers";
import AdminMemberships from "@/pages/admin/Memberships";
import AdminContracts from "@/pages/admin/Contracts";
import AdminPayments from "@/pages/admin/Payments";
import AdminInvoices from "@/pages/admin/Invoices";
import AdminReports from "@/pages/admin/Reports";
import AdminMarketing from "@/pages/admin/Marketing";
import AdminBranches from "@/pages/admin/Branches";
import AdminMaintenance from "@/pages/admin/Maintenance";
import AdminInsurance from "@/pages/admin/Insurance";
import AdminNotifications from "@/pages/admin/Notifications";
import AdminRoles from "@/pages/admin/Roles";
import AdminAuditLogs from "@/pages/admin/AuditLogs";
import AdminSupport from "@/pages/admin/Support";
import AdminSettings from "@/pages/admin/Settings";
import AdminTracking from "@/pages/admin/Tracking";

import SuperDashboard from "@/pages/super-admin/Dashboard";
import SuperRoles from "@/pages/super-admin/Roles";
import SuperAuditLogs from "@/pages/super-admin/AuditLogs";
import SuperSettings from "@/pages/super-admin/Settings";

const customerNav: NavItem[] = [
  { to: "/customer", label: "Dashboard", end: true },
  { to: "/customer/search", label: "Search Vehicles" },
  { to: "/booking", label: "Book" },
  { to: "/customer/rentals", label: "My Rentals" },
  { to: "/customer/tracking", label: "Tracking" },
  { to: "/customer/membership", label: "Membership" },
  { to: "/customer/wallet", label: "Wallet" },
  { to: "/customer/payments", label: "Payments" },
  { to: "/customer/documents", label: "Documents" },
  { to: "/customer/verification", label: "Verification" },
  { to: "/customer/contracts", label: "Contracts" },
  { to: "/customer/wishlist", label: "Wishlist" },
  { to: "/customer/notifications", label: "Notifications" },
  { to: "/customer/profile", label: "Profile" },
  { to: "/customer/settings", label: "Settings" },
  { to: "/customer/support", label: "Support" },
];

const agentNav: NavItem[] = [
  { to: "/agent", label: "Dashboard", end: true },
  { to: "/agent/reservations", label: "Reservations" },
  { to: "/agent/verification", label: "Verification" },
  { to: "/agent/handover", label: "Handover" },
  { to: "/agent/return", label: "Return" },
  { to: "/agent/contracts", label: "Contracts" },
  { to: "/agent/payments", label: "Payments" },
  { to: "/agent/calendar", label: "Calendar" },
  { to: "/agent/reports", label: "Reports" },
  { to: "/agent/notifications", label: "Notifications" },
];

const fleetNav: NavItem[] = [
  { to: "/fleet-portal", label: "Dashboard", end: true },
  { to: "/fleet-portal/management", label: "Fleet Management" },
  { to: "/fleet-portal/tracking", label: "Tracking" },
  { to: "/fleet-portal/map", label: "Live Map" },
  { to: "/fleet-portal/maintenance", label: "Maintenance" },
  { to: "/fleet-portal/availability", label: "Availability" },
  { to: "/fleet-portal/analytics", label: "Analytics" },
  { to: "/fleet-portal/reports", label: "Reports" },
];

const adminNav: NavItem[] = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/bookings", label: "Bookings" },
  { to: "/admin/customers", label: "Customers" },
  { to: "/admin/vehicles", label: "Vehicles" },
  { to: "/admin/tracking", label: "Tracking" },
  { to: "/admin/agents", label: "Agents" },
  { to: "/admin/fleet-managers", label: "Fleet Managers" },
  { to: "/admin/drivers", label: "Drivers" },
  { to: "/admin/memberships", label: "Memberships" },
  { to: "/admin/contracts", label: "Contracts" },
  { to: "/admin/payments", label: "Payments" },
  { to: "/admin/invoices", label: "Invoices" },
  { to: "/admin/maintenance", label: "Maintenance" },
  { to: "/admin/insurance", label: "Insurance" },
  { to: "/admin/marketing", label: "Marketing" },
  { to: "/admin/branches", label: "Branches" },
  { to: "/admin/reports", label: "Reports" },
  { to: "/admin/notifications", label: "Notifications" },
  { to: "/admin/roles", label: "Roles" },
  { to: "/admin/audit-logs", label: "Audit Logs" },
  { to: "/admin/support", label: "Support" },
  { to: "/admin/settings", label: "Settings" },
];

const superNav: NavItem[] = [
  { to: "/super-admin", label: "Dashboard", end: true },
  { to: "/super-admin/roles", label: "Roles & Permissions" },
  { to: "/super-admin/audit-logs", label: "Audit Logs" },
  { to: "/super-admin/settings", label: "Platform Settings" },
  { to: "/admin", label: "Open Admin CRM" },
];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/fleet" element={<Fleet />} />
        <Route path="/fleet/:id" element={<VehicleDetail />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/memberships" element={<Memberships />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/wishlist" element={<PublicWishlistPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/booking" element={<BookingWizard />} />

        <Route element={<AuthLayout />}>
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/reset-password" element={<ResetPassword />} />
          <Route path="/auth/otp" element={<OTP />} />
          <Route path="/auth/verify-email" element={<VerifyEmail />} />
          <Route path="/auth/social-callback" element={<SocialCallback />} />
          <Route path="/auth/profile-setup" element={<ProfileSetup />} />
        </Route>

        <Route element={<ProtectedRoute roles={["customer"]} />}>
          <Route element={<PortalLayout title="Customer Portal" nav={customerNav} basePath="/customer" />}>
            <Route path="/customer" element={<CustomerDashboard />} />
            <Route path="/customer/search" element={<CustomerSearch />} />
            <Route path="/customer/rentals" element={<CustomerRentals />} />
            <Route path="/customer/tracking" element={<CustomerTracking />} />
            <Route path="/customer/membership" element={<CustomerMembership />} />
            <Route path="/customer/wallet" element={<CustomerWallet />} />
            <Route path="/customer/payments" element={<CustomerPayments />} />
            <Route path="/customer/documents" element={<CustomerDocuments />} />
            <Route path="/customer/verification" element={<CustomerVerification />} />
            <Route path="/customer/contracts" element={<CustomerContracts />} />
            <Route path="/customer/wishlist" element={<CustomerWishlist />} />
            <Route path="/customer/notifications" element={<CustomerNotifications />} />
            <Route path="/customer/profile" element={<CustomerProfile />} />
            <Route path="/customer/settings" element={<CustomerSettings />} />
            <Route path="/customer/support" element={<CustomerSupport />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute roles={["rental_agent"]} />}>
          <Route element={<PortalLayout title="Rental Agent" nav={agentNav} basePath="/agent" />}>
            <Route path="/agent" element={<AgentDashboard />} />
            <Route path="/agent/reservations" element={<AgentReservations />} />
            <Route path="/agent/verification" element={<AgentVerification />} />
            <Route path="/agent/handover" element={<AgentHandover />} />
            <Route path="/agent/return" element={<AgentReturn />} />
            <Route path="/agent/contracts" element={<AgentContracts />} />
            <Route path="/agent/payments" element={<AgentPayments />} />
            <Route path="/agent/calendar" element={<AgentCalendar />} />
            <Route path="/agent/reports" element={<AgentReports />} />
            <Route path="/agent/notifications" element={<AgentNotifications />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute roles={["fleet_manager"]} />}>
          <Route element={<PortalLayout title="Fleet Manager" nav={fleetNav} basePath="/fleet-portal" />}>
            <Route path="/fleet-portal" element={<FleetDashboard />} />
            <Route path="/fleet-portal/management" element={<FleetManagement />} />
            <Route path="/fleet-portal/tracking" element={<FleetTracking />} />
            <Route path="/fleet-portal/map" element={<FleetTrackingMap />} />
            <Route path="/fleet-portal/maintenance" element={<FleetMaintenance />} />
            <Route path="/fleet-portal/availability" element={<FleetAvailability />} />
            <Route path="/fleet-portal/analytics" element={<FleetAnalytics />} />
            <Route path="/fleet-portal/reports" element={<FleetReports />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute roles={["admin", "super_admin"]} />}>
          <Route element={<PortalLayout title="Admin CRM" nav={adminNav} basePath="/admin" />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="/admin/customers" element={<AdminCustomers />} />
            <Route path="/admin/vehicles" element={<AdminVehicles />} />
            <Route path="/admin/tracking" element={<AdminTracking />} />
            <Route path="/admin/agents" element={<AdminAgents />} />
            <Route path="/admin/fleet-managers" element={<AdminFleetManagers />} />
            <Route path="/admin/drivers" element={<AdminDrivers />} />
            <Route path="/admin/memberships" element={<AdminMemberships />} />
            <Route path="/admin/contracts" element={<AdminContracts />} />
            <Route path="/admin/payments" element={<AdminPayments />} />
            <Route path="/admin/invoices" element={<AdminInvoices />} />
            <Route path="/admin/maintenance" element={<AdminMaintenance />} />
            <Route path="/admin/insurance" element={<AdminInsurance />} />
            <Route path="/admin/marketing" element={<AdminMarketing />} />
            <Route path="/admin/branches" element={<AdminBranches />} />
            <Route path="/admin/reports" element={<AdminReports />} />
            <Route path="/admin/notifications" element={<AdminNotifications />} />
            <Route path="/admin/roles" element={<AdminRoles />} />
            <Route path="/admin/audit-logs" element={<AdminAuditLogs />} />
            <Route path="/admin/support" element={<AdminSupport />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute roles={["super_admin"]} />}>
          <Route element={<PortalLayout title="Super Admin" nav={superNav} basePath="/super-admin" />}>
            <Route path="/super-admin" element={<SuperDashboard />} />
            <Route path="/super-admin/roles" element={<SuperRoles />} />
            <Route path="/super-admin/audit-logs" element={<SuperAuditLogs />} />
            <Route path="/super-admin/settings" element={<SuperSettings />} />
          </Route>
        </Route>

        <Route path="/login" element={<Navigate to="/auth/login" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
