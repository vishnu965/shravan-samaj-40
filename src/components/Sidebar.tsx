import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Settings, 
  Heart, 
  Download, 
  History, 
  HelpCircle, 
  LogOut,
  X,
  Image,
  Video,
  BookOpen,
  ShoppingBag,
  FileText
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <Card className="fixed top-0 left-0 h-full w-80 bg-gradient-card border-r border-border z-50 overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-primary">Shravan</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* User Info */}
          {user && (
            <div className="mb-6 p-4 bg-gradient-primary/10 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {user.user_metadata?.display_name || 'User'}
                  </h3>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Menu */}
          <nav className="space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/profile')}
            >
              <User className="w-5 h-5" />
              Profile
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/favorites')}
            >
              <Heart className="w-5 h-5" />
              Favorites
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/downloads')}
            >
              <Download className="w-5 h-5" />
              Downloads
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/history')}
            >
              <History className="w-5 h-5" />
              Listening History
            </Button>

            <Separator className="my-4" />

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/photos')}
            >
              <Image className="w-5 h-5" />
              Photos
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/videos')}
            >
              <Video className="w-5 h-5" />
              Videos
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/books')}
            >
              <BookOpen className="w-5 h-5" />
              Books
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/pdfs-gallery')}
            >
              <FileText className="w-5 h-5" />
              PDFs
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/items')}
            >
              <ShoppingBag className="w-5 h-5" />
              Shop
            </Button>

            <Separator className="my-4" />

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/content-manager')}
            >
              <Settings className="w-5 h-5" />
              Content Manager
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/settings')}
            >
              <Settings className="w-5 h-5" />
              Settings
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={() => handleNavigation('/help')}
            >
              <HelpCircle className="w-5 h-5" />
              Help & Support
            </Button>

            {user && (
              <>
                <Separator className="my-4" />
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-destructive hover:text-destructive"
                  onClick={signOut}
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </Button>
              </>
            )}
          </nav>
        </div>
      </Card>
    </>
  );
}