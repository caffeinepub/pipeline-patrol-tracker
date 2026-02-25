import React, { useState, useEffect } from 'react';
import { Loader2, Edit, AlertCircle } from 'lucide-react';
import { useUpdateGuardDetails } from '../hooks/useQueries';
import { type GuardInfo } from '../backend';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter
} from '@/components/ui/dialog';

interface EditGuardModalProps {
  guard: GuardInfo | null;
  onClose: () => void;
}

export default function EditGuardModal({ guard, onClose }: EditGuardModalProps) {
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const updateGuard = useUpdateGuardDetails();

  useEffect(() => {
    if (guard) {
      setDisplayName(guard.displayName);
      setError('');
      updateGuard.reset();
    }
  }, [guard]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!displayName.trim()) {
      setError('Display name is required.');
      return;
    }
    if (!guard) return;
    try {
      await updateGuard.mutateAsync({ guardId: guard.guardId, displayName: displayName.trim() });
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update guard.');
    }
  };

  return (
    <Dialog open={!!guard} onOpenChange={() => onClose()}>
      <DialogContent className="bg-card border-border sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-1">
            <div className="bg-primary/20 p-2 rounded-sm">
              <Edit className="h-5 w-5 text-primary" />
            </div>
            <DialogTitle className="font-barlow-condensed font-bold text-xl uppercase tracking-wide">
              Edit Guard
            </DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground text-sm">
            Update display name for Guard ID: <span className="text-foreground font-semibold">{guard?.guardId}</span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {error && (
            <Alert variant="destructive" className="border-destructive/50 bg-destructive/10">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Guard ID (Read-only)
            </Label>
            <Input
              value={guard?.guardId || ''}
              readOnly
              className="h-11 bg-muted border-border text-muted-foreground cursor-not-allowed"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="editDisplayName" className="text-xs font-semibold uppercase tracking-wide">
              Display Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="editDisplayName"
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              placeholder="Enter display name"
              required
              className="h-11 bg-secondary border-border text-foreground"
            />
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 h-11">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={updateGuard.isPending}
              className="flex-1 h-11 font-bold uppercase tracking-wide"
            >
              {updateGuard.isPending ? (
                <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Saving...</>
              ) : (
                'Save Changes'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
