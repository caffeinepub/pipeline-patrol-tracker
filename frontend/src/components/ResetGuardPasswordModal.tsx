import React, { useState, useEffect } from 'react';
import { Loader2, KeyRound, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useResetGuardPassword } from '../hooks/useQueries';
import { type GuardInfo } from '../backend';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter
} from '@/components/ui/dialog';

interface ResetGuardPasswordModalProps {
  guard: GuardInfo | null;
  onClose: () => void;
}

export default function ResetGuardPasswordModal({ guard, onClose }: ResetGuardPasswordModalProps) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const resetPassword = useResetGuardPassword();

  useEffect(() => {
    if (guard) {
      setNewPassword('');
      setConfirmPassword('');
      setError('');
      resetPassword.reset();
    }
  }, [guard]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!guard) return;
    try {
      await resetPassword.mutateAsync({ guardId: guard.guardId, newPassword });
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to reset password.');
    }
  };

  return (
    <Dialog open={!!guard} onOpenChange={() => onClose()}>
      <DialogContent className="bg-card border-border sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-1">
            <div className="bg-primary/20 p-2 rounded-sm">
              <KeyRound className="h-5 w-5 text-primary" />
            </div>
            <DialogTitle className="font-barlow-condensed font-bold text-xl uppercase tracking-wide">
              Reset Password
            </DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground text-sm">
            Reset password for Guard: <span className="text-foreground font-semibold">{guard?.displayName}</span>{' '}
            <span className="text-muted-foreground">({guard?.guardId})</span>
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
            <Label htmlFor="newPwd" className="text-xs font-semibold uppercase tracking-wide">
              New Password <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Input
                id="newPwd"
                type={showPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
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
            <Label htmlFor="confirmPwd" className="text-xs font-semibold uppercase tracking-wide">
              Confirm Password <span className="text-destructive">*</span>
            </Label>
            <Input
              id="confirmPwd"
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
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
              disabled={resetPassword.isPending}
              className="flex-1 h-11 font-bold uppercase tracking-wide"
            >
              {resetPassword.isPending ? (
                <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Resetting...</>
              ) : (
                'Reset Password'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
