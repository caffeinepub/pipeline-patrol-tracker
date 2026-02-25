import React, { useState } from 'react';
import { Users, UserPlus, Loader2 } from 'lucide-react';
import { useGetAllGuards } from '../hooks/useQueries';
import { type GuardInfo } from '../backend';
import AdminRouteGuard from '../components/AdminRouteGuard';
import LayoutWrapper from '../components/LayoutWrapper';
import GuardListTable from '../components/GuardListTable';
import AddGuardModal from '../components/AddGuardModal';
import EditGuardModal from '../components/EditGuardModal';
import ResetGuardPasswordModal from '../components/ResetGuardPasswordModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function GuardManagementPage() {
  const { data: guards = [], isLoading } = useGetAllGuards();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editGuard, setEditGuard] = useState<GuardInfo | null>(null);
  const [resetPasswordGuard, setResetPasswordGuard] = useState<GuardInfo | null>(null);

  const activeCount = guards.filter(g => g.isActive).length;

  return (
    <AdminRouteGuard>
      <LayoutWrapper showAdminNav>
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-2.5 rounded-sm">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="font-barlow-condensed font-bold text-2xl text-foreground uppercase tracking-wide">
                  Guard Management
                </h1>
                <p className="text-muted-foreground text-sm">
                  Manage security guard accounts and access
                </p>
              </div>
            </div>
            <Button
              onClick={() => setShowAddModal(true)}
              className="gap-2 h-11 font-bold uppercase tracking-wide"
            >
              <UserPlus className="h-4 w-4" />
              Add Guard
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="industrial-card p-4">
              <div className="text-2xl font-barlow-condensed font-bold text-primary">{guards.length}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mt-0.5">Total Guards</div>
            </div>
            <div className="industrial-card p-4">
              <div className="text-2xl font-barlow-condensed font-bold text-green-400">{activeCount}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mt-0.5">Active</div>
            </div>
            <div className="industrial-card p-4">
              <div className="text-2xl font-barlow-condensed font-bold text-muted-foreground">{guards.length - activeCount}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mt-0.5">Inactive</div>
            </div>
          </div>

          {/* Guard List */}
          <div className="industrial-card overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <span className="font-barlow-condensed font-bold text-sm uppercase tracking-widest text-foreground">
                Registered Guards
              </span>
              <Badge variant="outline" className="text-xs border-border text-muted-foreground">
                {guards.length} guard{guards.length !== 1 ? 's' : ''}
              </Badge>
            </div>
            {isLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <GuardListTable
                guards={guards}
                onEdit={setEditGuard}
                onResetPassword={setResetPasswordGuard}
              />
            )}
          </div>
        </div>

        {/* Modals */}
        <AddGuardModal open={showAddModal} onClose={() => setShowAddModal(false)} />
        <EditGuardModal guard={editGuard} onClose={() => setEditGuard(null)} />
        <ResetGuardPasswordModal guard={resetPasswordGuard} onClose={() => setResetPasswordGuard(null)} />
      </LayoutWrapper>
    </AdminRouteGuard>
  );
}
