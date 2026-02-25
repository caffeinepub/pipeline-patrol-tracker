import React, { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ClipboardList, CheckCircle2, PlusCircle } from 'lucide-react';
import { useGuardAuth } from '../hooks/useGuardAuth';
import PatrolLogForm from '../components/PatrolLogForm';
import LayoutWrapper from '../components/LayoutWrapper';
import { Button } from '@/components/ui/button';

export default function PatrolLogPage() {
  const { session, isAuthenticated } = useGuardAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/guard-login' });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !session) return null;

  const handleSuccess = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewLog = () => {
    setSubmitted(false);
    setFormKey(k => k + 1);
  };

  return (
    <LayoutWrapper showGuardNav>
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-primary/20 p-2.5 rounded-sm">
            <ClipboardList className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="font-barlow-condensed font-bold text-2xl text-foreground uppercase tracking-wide">
              Patrol Log Entry
            </h1>
            <p className="text-muted-foreground text-sm">
              Record your patrol observations and incidents
            </p>
          </div>
        </div>

        {submitted ? (
          /* Success Screen */
          <div className="industrial-card p-8 text-center space-y-6">
            <div className="flex justify-center">
              <div className="bg-green-500/20 p-4 rounded-full">
                <CheckCircle2 className="h-16 w-16 text-green-400" />
              </div>
            </div>
            <div>
              <h2 className="font-barlow-condensed font-bold text-2xl text-foreground uppercase tracking-wide mb-2">
                Log Submitted!
              </h2>
              <p className="text-muted-foreground">
                Your patrol log has been successfully recorded and stored.
              </p>
            </div>
            <div className="bg-secondary/50 rounded-sm p-4 text-left space-y-1">
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Submitted by</p>
              <p className="text-foreground font-semibold">{session.guardId}</p>
              <p className="text-xs text-muted-foreground">{new Date().toLocaleString()}</p>
            </div>
            <Button
              onClick={handleNewLog}
              className="w-full h-12 font-bold uppercase tracking-wider gap-2"
            >
              <PlusCircle className="h-5 w-5" />
              Submit Another Log
            </Button>
          </div>
        ) : (
          <PatrolLogForm
            key={formKey}
            guardId={session.guardId}
            onSuccess={handleSuccess}
          />
        )}
      </div>
    </LayoutWrapper>
  );
}
