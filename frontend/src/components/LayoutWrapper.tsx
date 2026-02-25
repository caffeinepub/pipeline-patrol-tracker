import React from 'react';
import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { Shield, LogOut, LayoutDashboard, Users, ClipboardList, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { useGuardAuth } from '../hooks/useGuardAuth';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';

interface LayoutWrapperProps {
  children: React.ReactNode;
  showGuardNav?: boolean;
  showAdminNav?: boolean;
}

export default function LayoutWrapper({ children, showGuardNav, showAdminNav }: LayoutWrapperProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { identity, clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { session: guardSession, logout: guardLogout } = useGuardAuth();
  const { data: isAdmin } = useIsCallerAdmin();
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const handleAdminLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: '/admin-login' });
  };

  const handleGuardLogout = () => {
    guardLogout();
    navigate({ to: '/guard-login' });
  };

  const isAdminRoute = currentPath.startsWith('/admin');
  const isGuardRoute = currentPath.startsWith('/patrol');

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img
                  src="/assets/generated/logo-mark.dim_256x256.png"
                  alt="Pipeline Patrol Tracker"
                  className="h-9 w-9 object-contain"
                />
              </div>
              <div className="hidden sm:block">
                <div className="font-barlow-condensed font-bold text-lg text-primary leading-none tracking-wide uppercase">
                  Pipeline Patrol
                </div>
                <div className="font-barlow text-xs text-muted-foreground tracking-widest uppercase">
                  Tracker
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-2">
              {showAdminNav && isAdmin && (
                <>
                  <Link to="/admin/dashboard">
                    <Button
                      variant={currentPath === '/admin/dashboard' ? 'default' : 'ghost'}
                      size="sm"
                      className="gap-2 touch-target"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Button>
                  </Link>
                  <Link to="/admin/users">
                    <Button
                      variant={currentPath === '/admin/users' ? 'default' : 'ghost'}
                      size="sm"
                      className="gap-2 touch-target"
                    >
                      <Users className="h-4 w-4" />
                      Guards
                    </Button>
                  </Link>
                </>
              )}
              {showGuardNav && guardSession && (
                <Link to="/patrol-log">
                  <Button
                    variant={currentPath === '/patrol-log' ? 'default' : 'ghost'}
                    size="sm"
                    className="gap-2 touch-target"
                  >
                    <ClipboardList className="h-4 w-4" />
                    Log Patrol
                  </Button>
                </Link>
              )}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {showAdminNav && identity && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleAdminLogout}
                  className="hidden md:flex gap-2 touch-target border-destructive/50 text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              )}
              {showGuardNav && guardSession && (
                <div className="hidden md:flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Guard</div>
                    <div className="text-sm font-semibold text-foreground">{guardSession.guardId}</div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleGuardLogout}
                    className="gap-2 touch-target border-destructive/50 text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 rounded-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors touch-target"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 py-3 space-y-2">
            {showAdminNav && isAdmin && (
              <>
                <Link to="/admin/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Button>
                </Link>
                <Link to="/admin/users" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                    <Users className="h-4 w-4" />
                    Manage Guards
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleAdminLogout}
                  className="w-full justify-start gap-2 text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </>
            )}
            {showGuardNav && guardSession && (
              <>
                <div className="px-2 py-1 text-sm text-muted-foreground">
                  Guard ID: <span className="text-foreground font-semibold">{guardSession.guardId}</span>
                </div>
                <Link to="/patrol-log" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                    <ClipboardList className="h-4 w-4" />
                    Log Patrol
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleGuardLogout}
                  className="w-full justify-start gap-2 text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </>
            )}
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-primary" />
            <span>© {new Date().getFullYear()} Pipeline Patrol Tracker. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-1">
            Built with{' '}
            <span className="text-primary mx-0.5">♥</span>
            {' '}using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'pipeline-patrol-tracker')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
