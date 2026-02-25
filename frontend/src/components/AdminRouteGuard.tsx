import React from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';
import AccessDeniedScreen from './AccessDeniedScreen';

interface AdminRouteGuardProps {
  children: React.ReactNode;
}

export default function AdminRouteGuard({ children }: AdminRouteGuardProps) {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();

  if (isInitializing || adminLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-muted-foreground font-medium">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    return (
      <AccessDeniedScreen
        message="Admin authentication required. Please log in with your admin credentials."
        backTo="/admin-login"
        backLabel="Go to Admin Login"
      />
    );
  }

  if (!isAdmin) {
    return (
      <AccessDeniedScreen
        message="This area is restricted to administrators only."
        backTo="/admin-login"
        backLabel="Go to Admin Login"
      />
    );
  }

  return <>{children}</>;
}
