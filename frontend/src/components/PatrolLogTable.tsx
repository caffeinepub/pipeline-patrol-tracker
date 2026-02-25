import React, { useState } from 'react';
import { type PatrolLog } from '../backend';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

type SortKey = keyof PatrolLog;
type SortDir = 'asc' | 'desc';

interface PatrolLogTableProps {
  logs: PatrolLog[];
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  return new Date(ms).toLocaleString();
}

function formatActivity(type: string): string {
  const map: Record<string, string> = {
    none: 'None',
    suspicious_persons_vehicles: 'Suspicious',
    unauthorized_access: 'Unauthorized',
    other: 'Other',
  };
  return map[type] || type;
}

export default function PatrolLogTable({ logs }: PatrolLogTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('timestamp');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const sorted = [...logs].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    let cmp = 0;
    if (typeof av === 'bigint' && typeof bv === 'bigint') {
      cmp = av < bv ? -1 : av > bv ? 1 : 0;
    } else if (typeof av === 'string' && typeof bv === 'string') {
      cmp = av.localeCompare(bv);
    } else if (typeof av === 'number' && typeof bv === 'number') {
      cmp = av - bv;
    }
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />;
    return sortDir === 'asc'
      ? <ArrowUp className="h-3.5 w-3.5 text-primary" />
      : <ArrowDown className="h-3.5 w-3.5 text-primary" />;
  };

  const SortableHead = ({ col, label }: { col: SortKey; label: string }) => (
    <TableHead
      className="cursor-pointer select-none whitespace-nowrap text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
      onClick={() => handleSort(col)}
    >
      <div className="flex items-center gap-1.5">
        {label}
        <SortIcon col={col} />
      </div>
    </TableHead>
  );

  if (logs.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg font-semibold">No patrol logs found</p>
        <p className="text-sm mt-1">Adjust filters or wait for guards to submit logs.</p>
      </div>
    );
  }

  return (
    <ScrollArea className="w-full">
      <div className="min-w-[900px]">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <SortableHead col="timestamp" label="Timestamp" />
              <SortableHead col="guardId" label="Guard ID" />
              <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Location</TableHead>
              <SortableHead col="unusualActivityType" label="Activity" />
              <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Villagers</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Police</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Sarpanch</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Incidents</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map((log, idx) => (
              <TableRow
                key={idx}
                className="border-border hover:bg-secondary/50 transition-colors"
              >
                <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatTimestamp(log.timestamp)}
                </TableCell>
                <TableCell className="font-semibold text-sm text-foreground whitespace-nowrap">
                  {log.guardId}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                  {log.latitude.toFixed(4)}, {log.longitude.toFixed(4)}
                </TableCell>
                <TableCell>
                  {log.unusualActivityType !== 'none' ? (
                    <Badge
                      variant="destructive"
                      className="text-xs whitespace-nowrap bg-destructive/20 text-destructive border-destructive/30"
                    >
                      {formatActivity(log.unusualActivityType)}
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-xs text-muted-foreground border-border">
                      None
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {Number(log.villagerInteractionCount) > 0 ? (
                    <span>{Number(log.villagerInteractionCount)} person{Number(log.villagerInteractionCount) !== 1 ? 's' : ''}</span>
                  ) : '—'}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground max-w-[120px] truncate">
                  {log.policeInteractionDetails || '—'}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground max-w-[120px] truncate">
                  {log.sarpanchInteractionDetails || '—'}
                </TableCell>
                <TableCell className="text-xs">
                  {log.incidents.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {log.incidents.map((inc, i) => (
                        <Badge key={i} variant="outline" className="text-xs border-primary/40 text-primary whitespace-nowrap">
                          {inc.replace(/_/g, ' ')}
                        </Badge>
                      ))}
                    </div>
                  ) : '—'}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground max-w-[150px] truncate">
                  {log.additionalNotes || '—'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </ScrollArea>
  );
}
