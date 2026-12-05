import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import RouteMeta from "@/components/RouteMeta";
import { BrandProvider } from "@/contexts/BrandContext";
import ScrollToTop from "@/components/ScrollToTop";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/admin/ProtectedRoute";
import AdminLayout from "@/components/admin/AdminLayout";
import ClientLayout from "@/components/client/ClientLayout";
import ClientProtectedRoute from "@/components/client/ClientProtectedRoute";
import Index from "./pages/Index";
const SolutionPage = lazy(() => import("./pages/SolutionPage"));
const TrialPage = lazy(() => import("./pages/TrialPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Login = lazy(() => import("./pages/admin/Login"));
const Signup = lazy(() => import("./pages/admin/Signup"));
const ForgotPassword = lazy(() => import("./pages/admin/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/admin/ResetPassword"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const Customers = lazy(() => import("./pages/admin/Customers"));
const Skus = lazy(() => import("./pages/admin/Skus"));
const Invoices = lazy(() => import("./pages/admin/Invoices"));
const InvoiceDashboard = lazy(() => import("./pages/admin/InvoiceDashboard"));
const InvoiceCost = lazy(() => import("./pages/admin/InvoiceCost"));
const InvoiceSale = lazy(() => import("./pages/admin/InvoiceSale"));
const InvoiceCostDetail = lazy(() => import("./pages/admin/InvoiceCostDetail"));
const InvoiceSaleDetail = lazy(() => import("./pages/admin/InvoiceSaleDetail"));
const CostTables = lazy(() => import("./pages/admin/CostTables"));
const SaleTables = lazy(() => import("./pages/admin/SaleTables"));
const Settings = lazy(() => import("./pages/admin/Settings"));
const Connections = lazy(() => import("./pages/admin/Connections"));
const Tenants = lazy(() => import("./pages/admin/Tenants"));
const AcronisBilling = lazy(() => import("./pages/admin/AcronisBilling"));
const TrialClientsPage = lazy(() => import("./pages/admin/TrialClients"));
const AuditLogs = lazy(() => import("./pages/admin/AuditLogs"));
const Tickets = lazy(() => import("./pages/admin/Tickets"));
const SupportSchedule = lazy(() => import("./pages/admin/SupportSchedule"));
const CommercialRequests = lazy(() => import("./pages/admin/CommercialRequests"));
const UsersPage = lazy(() => import("./pages/admin/Users"));
const FinancialSummary = lazy(() => import("./pages/admin/financial/FinancialSummary"));
const CFOPanel = lazy(() => import("./pages/admin/financial/CFOPanel"));
const DRECaixa = lazy(() => import("./pages/admin/financial/DRECaixa"));
const Revenues = lazy(() => import("./pages/admin/financial/Revenues"));
const Expenses = lazy(() => import("./pages/admin/financial/Expenses"));
const Commissions = lazy(() => import("./pages/admin/financial/Commissions"));
const Automations = lazy(() => import("./pages/admin/financial/Automations"));
const FinancialCategories = lazy(() => import("./pages/admin/financial/Categories"));
const ClientLogin = lazy(() => import("./pages/client/ClientLogin"));
const ClientSignup = lazy(() => import("./pages/client/ClientSignup"));
const ClientDashboard = lazy(() => import("./pages/client/ClientDashboard"));
const ClientTickets = lazy(() => import("./pages/client/ClientTickets"));
const ClientInvoices = lazy(() => import("./pages/client/ClientInvoices"));
const ClientServices = lazy(() => import("./pages/client/ClientServices"));
const ClientOmbudsman = lazy(() => import("./pages/client/ClientOmbudsman"));
const AdminOmbudsman = lazy(() => import("./pages/admin/Ombudsman"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const LgpdRequest = lazy(() => import("./pages/LgpdRequest"));
const Lgpd = lazy(() => import("./pages/Lgpd"));
const PublicOmbudsman = lazy(() => import("./pages/PublicOmbudsman"));
const KnowledgeBase = lazy(() => import("./pages/KnowledgeBase"));
const QuoteTrackingPage = lazy(() => import("./pages/QuoteTrackingPage"));
const BookingPage = lazy(() => import("./pages/BookingPage"));
const Unsubscribe = lazy(() => import("./pages/Unsubscribe"));
import CookieConsentBanner from "./components/CookieConsentBanner";
const LgpdDashboard = lazy(() => import("./pages/admin/lgpd/LgpdDashboard"));
const LgpdRopa = lazy(() => import("./pages/admin/lgpd/LgpdRopa"));
const LgpdConsents = lazy(() => import("./pages/admin/lgpd/LgpdConsents"));
const LgpdRequests = lazy(() => import("./pages/admin/lgpd/LgpdRequests"));
const LgpdIncidents = lazy(() => import("./pages/admin/lgpd/LgpdIncidents"));
const Quotes = lazy(() => import("./pages/admin/Quotes"));
const CRMDashboard = lazy(() => import("./pages/admin/crm/CRMDashboard"));
const CRMPipeline = lazy(() => import("./pages/admin/crm/CRMPipeline"));
const CRMLeads = lazy(() => import("./pages/admin/crm/CRMLeads"));
const CRMAgenda = lazy(() => import("./pages/admin/crm/CRMAgenda"));
const CRMChat = lazy(() => import("./pages/admin/crm/CRMChat"));
const CRMChatSettings = lazy(() => import("./pages/admin/crm/CRMChatSettings"));
const CRMWhatsAppConnect = lazy(() => import("./pages/admin/crm/CRMWhatsAppConnect"));
const CRMChatbot = lazy(() => import("./pages/admin/crm/CRMChatbot"));
const CRMMarketingDashboard = lazy(() => import("./pages/admin/crm/CRMMarketingDashboard"));
const CRMWhatsAppMetrics = lazy(() => import("./pages/admin/crm/CRMWhatsAppMetrics"));
const MarketingDashboard = lazy(() => import("./pages/admin/marketing/MarketingDashboard"));
const EmailCampaigns = lazy(() => import("./pages/admin/marketing/EmailCampaigns"));
const EmailLists = lazy(() => import("./pages/admin/marketing/EmailLists"));
const EmailTemplates = lazy(() => import("./pages/admin/marketing/EmailTemplates"));
const SmsDashboard = lazy(() => import("./pages/admin/sms/SmsDashboard"));
const SmsCampaigns = lazy(() => import("./pages/admin/sms/SmsCampaigns"));
const SmsContacts = lazy(() => import("./pages/admin/sms/SmsContacts"));
const SmsTemplates = lazy(() => import("./pages/admin/sms/SmsTemplates"));
const AnalyticsDashboard = lazy(() => import("./pages/admin/analytics/AnalyticsDashboard"));
const Unauthorized = lazy(() => import("./pages/admin/Unauthorized"));
const BrandSettings = lazy(() => import("./pages/admin/BrandSettings"));
const Documentation = lazy(() => import("./pages/admin/Documentation"));
import { useAnalyticsTracker } from "./hooks/useAnalyticsTracker";

const queryClient = new QueryClient();

const PageFallback = () => (
  <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Carregando">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  </div>
);

const AnalyticsTracker = () => { useAnalyticsTracker(); return null; };

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrandProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <RouteMeta />
        <AnalyticsTracker />
        <AuthProvider>
          <CookieConsentBanner />
          <Suspense fallback={<PageFallback />}>
          <Routes>
            {/* Landing page pública */}
            <Route path="/" element={<Index />} />
            <Route path="/solucao/:slug" element={<SolutionPage />} />
            <Route path="/teste-gratis" element={<TrialPage />} />
            <Route path="/privacidade" element={<PrivacyPolicy />} />
            <Route path="/cookies" element={<CookiePolicy />} />
            <Route path="/lgpd" element={<Lgpd />} />
            <Route path="/lgpd/solicitar" element={<LgpdRequest />} />
            <Route path="/ouvidoria" element={<PublicOmbudsman />} />
            <Route path="/base-conhecimento" element={<KnowledgeBase />} />
            <Route path="/cotacao/:token" element={<QuoteTrackingPage />} />
            <Route path="/agendar/:token" element={<BookingPage />} />
            <Route path="/unsubscribe" element={<Unsubscribe />} />

            {/* Auth pages - Admin */}
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin/signup" element={<Signup />} />
            <Route path="/admin/forgot-password" element={<ForgotPassword />} />
            <Route path="/admin/reset-password" element={<ResetPassword />} />
            <Route path="/admin/unauthorized" element={<Unauthorized />} />

            {/* Portal admin protegido */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="customers" element={<Customers />} />
              {/* SKUs route kept for backward compatibility */}
              <Route path="skus" element={<Skus />} />
              <Route path="invoices" element={<Invoices />} />
              <Route path="invoices/dashboard" element={<InvoiceDashboard />} />
              <Route path="invoices/custo" element={<InvoiceCost />} />
              <Route path="invoices/custo/:id" element={<InvoiceCostDetail />} />
              <Route path="invoices/venda" element={<InvoiceSale />} />
              <Route path="invoices/venda/:id" element={<InvoiceSaleDetail />} />
              <Route path="cost-tables" element={<CostTables />} />
              <Route path="sale-tables" element={<SaleTables />} />
              <Route path="connections" element={<Connections />} />
              <Route path="tenants" element={<Tenants />} />
              <Route path="acronis-billing" element={<AcronisBilling />} />
              <Route path="trial-clients" element={<TrialClientsPage />} />
              <Route path="settings" element={<Settings />} />
              <Route path="marca" element={<BrandSettings />} />
              <Route path="audit-logs" element={<AuditLogs />} />
              <Route path="tickets" element={<Tickets />} />
              <Route path="support-schedule" element={<SupportSchedule />} />
              <Route path="commercial-requests" element={<CommercialRequests />} />
              <Route path="quotes" element={<Quotes />} />
              <Route path="crm" element={<CRMDashboard />} />
              <Route path="crm/pipeline" element={<CRMPipeline />} />
              <Route path="crm/leads" element={<CRMLeads />} />
              <Route path="crm/agenda" element={<CRMAgenda />} />
              <Route path="crm/chat" element={<CRMChat />} />
              <Route path="crm/chat/settings" element={<CRMChatSettings />} />
              <Route path="crm/whatsapp-connect" element={<CRMWhatsAppConnect />} />
              <Route path="crm/chatbot" element={<CRMChatbot />} />
              <Route path="crm/whatsapp-metrics" element={<CRMWhatsAppMetrics />} />
              <Route path="crm/requests" element={<CommercialRequests />} />
              <Route path="crm/quotes" element={<Quotes />} />
              <Route path="crm/marketing" element={<CRMMarketingDashboard />} />
              <Route path="marketing" element={<MarketingDashboard />} />
              <Route path="marketing/campaigns" element={<EmailCampaigns />} />
              <Route path="marketing/lists" element={<EmailLists />} />
              <Route path="marketing/templates" element={<EmailTemplates />} />
              <Route path="sms" element={<SmsDashboard />} />
              <Route path="sms/campaigns" element={<SmsCampaigns />} />
              <Route path="sms/contacts" element={<SmsContacts />} />
              <Route path="sms/templates" element={<SmsTemplates />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
              <Route path="users" element={<UsersPage />} />
              <Route path="ouvidoria" element={<AdminOmbudsman />} />
              <Route path="lgpd" element={<LgpdDashboard />} />
              <Route path="lgpd/ropa" element={<LgpdRopa />} />
              <Route path="lgpd/consents" element={<LgpdConsents />} />
              <Route path="lgpd/requests" element={<LgpdRequests />} />
              <Route path="lgpd/incidents" element={<LgpdIncidents />} />
              <Route path="financial" element={<FinancialSummary />} />
              <Route path="financial/cfo" element={<CFOPanel />} />
              <Route path="financial/dre" element={<DRECaixa />} />
              <Route path="financial/receitas" element={<Revenues />} />
              <Route path="financial/despesas" element={<Expenses />} />
              <Route path="financial/comissoes" element={<Commissions />} />
              <Route path="financial/automacoes" element={<Automations />} />
              <Route path="financial/categorias" element={<FinancialCategories />} />
              <Route path="documentacao" element={<Documentation />} />
            </Route>

            {/* Portal do Cliente */}
            <Route path="/portal/login" element={<ClientLogin />} />
            <Route path="/portal/signup" element={<ClientSignup />} />
            <Route
              path="/portal"
              element={
                <ClientProtectedRoute>
                  <ClientLayout />
                </ClientProtectedRoute>
              }
            >
              <Route index element={<ClientDashboard />} />
              <Route path="chamados" element={<ClientTickets />} />
              <Route path="faturas" element={<ClientInvoices />} />
              <Route path="servicos" element={<ClientServices />} />
              <Route path="ouvidoria" element={<ClientOmbudsman />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
    </BrandProvider>
  </QueryClientProvider>
);

export default App;
