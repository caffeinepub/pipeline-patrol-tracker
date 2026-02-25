import React, { useState } from 'react';
import { Loader2, User } from 'lucide-react';
import { useSaveCallerUserProfile } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface ProfileSetupModalProps {
  open: boolean;
}

export default function ProfileSetupModal({ open }: ProfileSetupModalProps) {
  const [name, setName] = useState('');
  const saveProfile = useSaveCallerUserProfile();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await saveProfile.mutateAsync({ name: name.trim(), role: 'admin' });
  };

  return (
    <Dialog open={open}>
      <DialogContent className="bg-card border-border sm:max-w-md" onInteractOutside={e => e.preventDefault()}>
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-primary/20 p-2 rounded-sm">
              <User className="h-6 w-6 text-primary" />
            </div>
            <DialogTitle className="font-barlow-condensed font-bold text-xl uppercase tracking-wide">
              Admin Profile Setup
            </DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground">
            Welcome! Please enter your name to complete your admin profile setup.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="adminName" className="text-sm font-semibold uppercase tracking-wide">
              Your Name
            </Label>
            <Input
              id="adminName"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="h-11 bg-secondary border-border"
            />
          </div>
          <Button
            type="submit"
            disabled={saveProfile.isPending || !name.trim()}
            className="w-full h-11 font-bold uppercase tracking-wider"
          >
            {saveProfile.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              'Complete Setup'
            )}
          </Button>
          {saveProfile.isError && (
            <p className="text-destructive text-sm text-center">Failed to save profile. Please try again.</p>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
