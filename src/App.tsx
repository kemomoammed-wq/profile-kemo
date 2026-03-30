import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import CV from "./pages/CV";
import NotFound from "./pages/NotFound";
import EcommercePlatform from "./pages/projects/EcommercePlatform";
import CMSPlatform from "./pages/projects/CMSPlatform";
import FlutterWebApp from "./pages/projects/FlutterWebApp";
import AnalyticsDashboard from "./pages/projects/AnalyticsDashboard";
import ChatApp from "./pages/projects/ChatApp";
import PortfolioWebsite from "./pages/projects/PortfolioWebsite";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/cv" element={<CV />} />
              <Route path="/projects/ecommerce" element={<EcommercePlatform />} />
              <Route path="/projects/cms" element={<CMSPlatform />} />
              <Route path="/projects/flutter-app" element={<FlutterWebApp />} />
              <Route path="/projects/dashboard" element={<AnalyticsDashboard />} />
              <Route path="/projects/chat" element={<ChatApp />} />
              <Route path="/projects/portfolio" element={<PortfolioWebsite />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
