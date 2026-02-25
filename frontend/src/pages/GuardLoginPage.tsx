import React, { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Shield } from 'lucide-react';
import GuardLoginForm from '../components/GuardLoginForm';
import { useGuardAuth } from '../hooks/useGuardAuth';

export default function GuardLoginPage() {
  const { isAuthenticated } = useGuardAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: '/patrol-log' });
    }
  }, [isAuthenticated, navigate]);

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
            <Shield className="h-4 w-4" />
            <span>Guard Portal</span>
          </div>
        </div>

        {/* Login Card */}
        <div className="industrial-card p-6 shadow-amber-sm">
          <div className="mb-6">
            <h2 className="font-barlow-condensed font-bold text-xl text-foreground uppercase tracking-wide mb-1">
              Guard Sign In
            </h2>
            <p className="text-muted-foreground text-sm">
              Enter your Guard ID and password to access the patrol log system.
            </p>
          </div>
          <GuardLoginForm />
        </div>

        {/* Admin link */}
        <div className="text-center mt-6">
          <p className="text-muted-foreground text-sm">
            Admin?{' '}
            <a
              href="/admin-login"
              className="text-primary hover:underline font-semibold"
              onClick={e => {
                e.preventDefault();
                window.location.href = '/admin-login';
              }}
            >
              Access Admin Portal →
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
