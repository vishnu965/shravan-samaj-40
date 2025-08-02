import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import Home from "./pages/Home";
import Onboarding from "./pages/Onboarding";
import Auth from "./pages/Auth";
import Notifications from "./pages/Notifications";
import Player from "./pages/Player";
import PhotoGallery from "./pages/PhotoGallery";
import PDFGallery from "./pages/PDFGallery";
import NotFound from "./pages/NotFound";
import ContentManager from "./pages/ContentManager";
import Subscription from "./pages/Subscription";
import Explore from "./pages/Explore";
import MySpace from "./pages/MySpace";
import CategoryContent from "./pages/CategoryContent";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <LanguageProvider>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
            <Routes>
              <Route path="/" element={<Onboarding />} />
              <Route path="/home" element={<Home />} />
              <Route path="/subscription" element={<Subscription />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/my-space" element={<MySpace />} />
              <Route path="/category/:category" element={<CategoryContent />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/player/:id" element={<Player />} />
              <Route path="/content-manager" element={<ContentManager />} />
              <Route path="/photos" element={<PhotoGallery />} />
              <Route path="/pdfs" element={<PDFGallery />} />
              <Route path="/index" element={<Index />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
