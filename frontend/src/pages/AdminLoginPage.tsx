import React, { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Shield, Loader2, LogIn, LogOut } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function AdminLoginPage() {
  const { login, clear, loginStatus, identity, isInitializing } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';
  const isError = loginStatus === 'loginError';

  useEffect(() => {
    if (isAuthenticated && isAdmin && !adminLoading) {
      navigate({ to: '/admin/dashboard' });
    }
  }, [isAuthenticated, isAdmin, adminLoading, navigate]);

  const handleLogin = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: unknown) {
        if (error instanceof Error && error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo & Branding */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl" />
              <img
                src="/assets/generated/logo-mark.dim_256x256.png"
                alt="Pipeline Patrol Tracker"
                className="relative h-20 w-20 object-contain"
              />
            </div>
          </div>
          <h1 className="font-barlow-condensed font-extrabold text-3xl text-foreground uppercase tracking-widest mb-1">
            Pipeline Patrol
          </h1>
          <p className="font-barlow-condensed font-bold text-lg text-primary uppercase tracking-widest mb-3">
            Tracker
          </p>
          <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
            <Shield className="h-4 w-4 text-primary" />
            <span className="font-semibold text-primary">Admin Portal</span>
          </div>
        </div>

        {/* Login Card */}
        <div className="industrial-card p-6 shadow-amber-sm">
          <div className="mb-6">
            <h2 className="font-barlow-condensed font-bold text-xl text-foreground uppercase tracking-wide mb-1">
              Administrator Access
            </h2>
            <p className="text-muted-foreground text-sm">
              Authenticate with your Internet Identity to access the admin dashboard.
            </p>
          </div>

          {isError && (
            <Alert variant="destructive" className="mb-4 border-destructive/50 bg-destructive/10">
              <AlertDescription>Authentication failed. Please try again.</AlertDescription>
            </Alert>
          )}

          {isAuthenticated && !isAdmin && !adminLoading && (
            <Alert className="mb-4 border-destructive/50 bg-destructive/10">
              <AlertDescription className="text-destructive">
                Your account does not have admin privileges. Please contact the system administrator.
              </AlertDescription>
            </Alert>
          )}

          {isInitializing || adminLoading ? (
            <div className="flex items-center justify-center py-6">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="w-full h-12 text-base font-bold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-amber-sm"
            >
              {isLoggingIn ? (
                <><Loader2 className="h-5 w-5 mr-2 animate-spin" /> Authenticating...</>
              ) : isAuthenticated ? (
                <><LogOut className="h-5 w-5 mr-2" /> Sign Out</>
              ) : (
                <><LogIn className="h-5 w-5 mr-2" /> Sign In with Internet Identity</>
              )}
            </Button>
          )}
        </div>

        {/* Guard link */}
        <div className="text-center mt-6">
          <p className="text-muted-foreground text-sm">
            Security Guard?{' '}
            <a
              href="/guard-login"
              className="text-primary hover:underline font-semibold"
              onClick={e => {
                e.preventDefault();
                window.location.href = '/guard-login';
              }}
            >
              Guard Portal →
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
