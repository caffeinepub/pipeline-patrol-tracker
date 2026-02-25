import React from 'react';
import { Link } from '@tanstack/react-router';
import { Shield, ClipboardList, LayoutDashboard, Users, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg text-center space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl scale-150" />
            <img
              src="/assets/generated/logo-mark.dim_256x256.png"
              alt="Pipeline Patrol Tracker"
              className="relative h-24 w-24 object-contain"
            />
          </div>
        </div>

        {/* Title */}
        <div>
          <h1 className="font-barlow-condensed font-extrabold text-4xl sm:text-5xl text-foreground uppercase tracking-widest mb-2">
            Pipeline Patrol
          </h1>
          <p className="font-barlow-condensed font-bold text-2xl text-primary uppercase tracking-widest mb-4">
            Tracker
          </p>
          <p className="text-muted-foreground text-base max-w-sm mx-auto">
            Secure patrol logging system for petroleum pipeline Right-of-Way security operations.
          </p>
        </div>

        {/* Portal Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/guard-login">
            <div className="industrial-card p-6 hover:border-primary/50 hover:shadow-amber-sm transition-all cursor-pointer group text-left">
              <div className="bg-primary/20 p-3 rounded-sm w-fit mb-4 group-hover:bg-primary/30 transition-colors">
                <ClipboardList className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-barlow-condensed font-bold text-lg text-foreground uppercase tracking-wide mb-1">
                Guard Portal
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Log patrol activities, incidents, and interactions
              </p>
              <div className="flex items-center gap-1 text-primary text-sm font-semibold">
                Sign In <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          </Link>

          <Link to="/admin-login">
            <div className="industrial-card p-6 hover:border-primary/50 hover:shadow-amber-sm transition-all cursor-pointer group text-left">
              <div className="bg-primary/20 p-3 rounded-sm w-fit mb-4 group-hover:bg-primary/30 transition-colors">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-barlow-condensed font-bold text-lg text-foreground uppercase tracking-wide mb-1">
                Admin Portal
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                View logs, manage guards, and export reports
              </p>
              <div className="flex items-center gap-1 text-primary text-sm font-semibold">
                Sign In <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3 pt-4">
          {[
            { icon: ClipboardList, label: 'GPS Logging' },
            { icon: LayoutDashboard, label: 'Dashboard' },
            { icon: Users, label: 'Guard Mgmt' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 p-3 rounded-sm bg-secondary/30">
              <Icon className="h-5 w-5 text-primary" />
              <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
