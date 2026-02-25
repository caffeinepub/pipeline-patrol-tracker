import React from 'react';
import { X, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export interface FilterState {
  guardId: string;
  fromDate: string;
  toDate: string;
}

interface PatrolLogFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  guardIds: string[];
}

export default function PatrolLogFilters({ filters, onChange, guardIds }: PatrolLogFiltersProps) {
  const hasFilters = filters.guardId || filters.fromDate || filters.toDate;

  const clearFilters = () => {
    onChange({ guardId: '', fromDate: '', toDate: '' });
  };

  return (
    <div className="industrial-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="h-4 w-4 text-primary" />
        <span className="font-barlow-condensed font-bold text-sm uppercase tracking-widest text-foreground">
          Filters
        </span>
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="ml-auto h-7 gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <X className="h-3 w-3" />
            Clear
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Guard ID
          </Label>
          <Input
            type="text"
            value={filters.guardId}
            onChange={e => onChange({ ...filters, guardId: e.target.value })}
            placeholder="Filter by Guard ID..."
            list="guard-ids"
            className="h-10 bg-secondary border-border text-foreground text-sm"
          />
          <datalist id="guard-ids">
            {guardIds.map(id => <option key={id} value={id} />)}
          </datalist>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            From Date
          </Label>
          <Input
            type="date"
            value={filters.fromDate}
            onChange={e => onChange({ ...filters, fromDate: e.target.value })}
            className="h-10 bg-secondary border-border text-foreground text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            To Date
          </Label>
          <Input
            type="date"
            value={filters.toDate}
            onChange={e => onChange({ ...filters, toDate: e.target.value })}
            className="h-10 bg-secondary border-border text-foreground text-sm"
          />
        </div>
      </div>
    </div>
  );
}
