import React from 'react';
import { Edit, KeyRound, ToggleLeft, ToggleRight, Loader2 } from 'lucide-react';
import { type GuardInfo } from '../backend';
import { useUpdateGuardStatus } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from '@/components/ui/table';

interface GuardListTableProps {
  guards: GuardInfo[];
  onEdit: (guard: GuardInfo) => void;
  onResetPassword: (guard: GuardInfo) => void;
}

export default function GuardListTable({ guards, onEdit, onResetPassword }: GuardListTableProps) {
  const updateStatus = useUpdateGuardStatus();

  const handleToggleStatus = (guard: GuardInfo) => {
    updateStatus.mutate({ guardId: guard.guardId, isActive: !guard.isActive });
  };

  if (guards.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg font-semibold">No guards registered</p>
        <p className="text-sm mt-1">Click "Add Guard" to create the first guard account.</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-transparent">
          <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Guard ID</TableHead>
          <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Display Name</TableHead>
          <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</TableHead>
          <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {guards.map(guard => (
          <TableRow
            key={guard.guardId}
            className={`border-border transition-colors ${!guard.isActive ? 'opacity-50' : 'hover:bg-secondary/50'}`}
          >
            <TableCell className="font-semibold text-sm text-foreground font-mono">
              {guard.guardId}
            </TableCell>
            <TableCell className="text-sm text-foreground">
              {guard.displayName}
            </TableCell>
            <TableCell>
              {guard.isActive ? (
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                  Active
                </Badge>
              ) : (
                <Badge variant="outline" className="text-muted-foreground border-border text-xs">
                  Inactive
                </Badge>
              )}
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(guard)}
                  className="h-9 w-9 p-0 hover:bg-secondary hover:text-primary"
                  title="Edit guard"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onResetPassword(guard)}
                  className="h-9 w-9 p-0 hover:bg-secondary hover:text-primary"
                  title="Reset password"
                >
                  <KeyRound className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleToggleStatus(guard)}
                  disabled={updateStatus.isPending}
                  className={`h-9 w-9 p-0 hover:bg-secondary ${guard.isActive ? 'hover:text-destructive' : 'hover:text-green-400'}`}
                  title={guard.isActive ? 'Deactivate guard' : 'Activate guard'}
                >
                  {updateStatus.isPending && updateStatus.variables?.guardId === guard.guardId ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : guard.isActive ? (
                    <ToggleRight className="h-4 w-4" />
                  ) : (
                    <ToggleLeft className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
