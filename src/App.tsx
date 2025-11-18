import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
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
import Photos from "./pages/Photos";
import Videos from "./pages/Videos";
import VideoPlayer from "./pages/VideoPlayer";
import Books from "./pages/Books";
import BookReader from "./pages/BookReader";
import Items from "./pages/Items";
import PDFs from "./pages/PDFs";
import PDFViewer from "./pages/PDFViewer";
import PhotoManager from "./pages/PhotoManager";
import VideoManager from "./pages/VideoManager";
import PDFManager from "./pages/PDFManager";
import BookManager from "./pages/BookManager";
import ItemManager from "./pages/ItemManager";
import Settings from "./pages/Settings";
import History from "./pages/History";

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
              <Route path="/auth" element={<Auth />} />
              <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
              <Route path="/subscription" element={<ProtectedRoute><Subscription /></ProtectedRoute>} />
              <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
              <Route path="/my-space" element={<ProtectedRoute><MySpace /></ProtectedRoute>} />
              <Route path="/category/:category" element={<ProtectedRoute><CategoryContent /></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
              <Route path="/player/:id" element={<ProtectedRoute><Player /></ProtectedRoute>} />
              <Route path="/content-manager" element={<ProtectedRoute><ContentManager /></ProtectedRoute>} />
              <Route path="/photos-gallery" element={<ProtectedRoute><PhotoGallery /></ProtectedRoute>} />
              <Route path="/pdfs-gallery" element={<ProtectedRoute><PDFs /></ProtectedRoute>} />
              <Route path="/pdf-viewer/:id" element={<ProtectedRoute><PDFViewer /></ProtectedRoute>} />
              <Route path="/photos" element={<ProtectedRoute><Photos /></ProtectedRoute>} />
              <Route path="/videos" element={<ProtectedRoute><Videos /></ProtectedRoute>} />
              <Route path="/video-player/:id" element={<ProtectedRoute><VideoPlayer /></ProtectedRoute>} />
              <Route path="/books" element={<ProtectedRoute><Books /></ProtectedRoute>} />
              <Route path="/book-reader/:id" element={<ProtectedRoute><BookReader /></ProtectedRoute>} />
              <Route path="/items" element={<ProtectedRoute><Items /></ProtectedRoute>} />
              <Route path="/photo-manager" element={<ProtectedRoute><PhotoManager /></ProtectedRoute>} />
              <Route path="/video-manager" element={<ProtectedRoute><VideoManager /></ProtectedRoute>} />
              <Route path="/pdf-manager" element={<ProtectedRoute><PDFManager /></ProtectedRoute>} />
              <Route path="/book-manager" element={<ProtectedRoute><BookManager /></ProtectedRoute>} />
              <Route path="/item-manager" element={<ProtectedRoute><ItemManager /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
              <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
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
