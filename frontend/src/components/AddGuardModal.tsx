import React, { useState } from 'react';
import { Loader2, UserPlus, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAddGuard } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter
} from '@/components/ui/dialog';

interface AddGuardModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AddGuardModal({ open, onClose }: AddGuardModalProps) {
  const [guardId, setGuardId] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const addGuard = useAddGuard();

  const resetForm = () => {
    setGuardId('');
    setDisplayName('');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setValidationError('');
    addGuard.reset();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!guardId.trim()) {
      setValidationError('Guard ID is required.');
      return;
    }
    if (!displayName.trim()) {
      setValidationError('Display name is required.');
      return;
    }
    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.');
      return;
    }

    try {
      await addGuard.mutateAsync({ guardId: guardId.trim(), displayName: displayName.trim(), password });
      handleClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to add guard.';
      setValidationError(msg);
    }
  };

  return (
    <Dialog open={open} onOpenChange={open ? handleClose : undefined}>
      <DialogContent className="bg-card border-border sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-1">
            <div className="bg-primary/20 p-2 rounded-sm">
              <UserPlus className="h-5 w-5 text-primary" />
            </div>
            <DialogTitle className="font-barlow-condensed font-bold text-xl uppercase tracking-wide">
              Add New Guard
            </DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground text-sm">
            Create a new guard account with a unique ID and password.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {(validationError || addGuard.isError) && (
            <Alert variant="destructive" className="border-destructive/50 bg-destructive/10">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {validationError || (addGuard.error instanceof Error ? addGuard.error.message : 'Failed to add guard.')}
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="newGuardId" className="text-xs font-semibold uppercase tracking-wide">
              Guard ID <span className="text-destructive">*</span>
            </Label>
            <Input
              id="newGuardId"
              value={guardId}
              onChange={e => setGuardId(e.target.value)}
              placeholder="e.g. G-001"
              required
              className="h-11 bg-secondary border-border text-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="newDisplayName" className="text-xs font-semibold uppercase tracking-wide">
              Display Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="newDisplayName"
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              placeholder="e.g. Rajesh Kumar"
              required
              className="h-11 bg-secondary border-border text-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="newPassword" className="text-xs font-semibold uppercase tracking-wide">
              Password <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Input
                id="newPassword"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                required
                className="h-11 bg-secondary border-border text-foreground pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword" className="text-xs font-semibold uppercase tracking-wide">
              Confirm Password <span className="text-destructive">*</span>
            </Label>
            <Input
              id="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              required
              className="h-11 bg-secondary border-border text-foreground"
            />
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button type="button" variant="outline" onClick={handleClose} className="flex-1 h-11">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={addGuard.isPending}
              className="flex-1 h-11 font-bold uppercase tracking-wide"
            >
              {addGuard.isPending ? (
                <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Adding...</>
              ) : (
                'Add Guard'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
