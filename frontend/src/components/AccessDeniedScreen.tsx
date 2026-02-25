import React from 'react';
import { Link } from '@tanstack/react-router';
import { ShieldX, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AccessDeniedScreenProps {
  message?: string;
  backTo?: string;
  backLabel?: string;
}

export default function AccessDeniedScreen({
  message = 'You do not have permission to access this area.',
  backTo = '/',
  backLabel = 'Go Back',
}: AccessDeniedScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="bg-destructive/10 border border-destructive/30 rounded-sm p-6 mb-6">
        <ShieldX className="h-16 w-16 text-destructive mx-auto" />
      </div>
      <h1 className="font-barlow-condensed font-bold text-3xl text-foreground uppercase tracking-wide mb-2">
        Access Denied
      </h1>
      <p className="text-muted-foreground text-base max-w-sm mb-8">{message}</p>
      <Link to={backTo}>
        <Button variant="outline" className="gap-2 touch-target">
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Button>
      </Link>
    </div>
  );
}
