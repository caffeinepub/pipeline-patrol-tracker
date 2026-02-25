import React, { useState, useMemo } from 'react';
import { LayoutDashboard, Download, RefreshCw, Loader2 } from 'lucide-react';
import { useGetAllPatrolLogs } from '../hooks/useQueries';
import { type PatrolLog } from '../backend';
import AdminRouteGuard from '../components/AdminRouteGuard';
import LayoutWrapper from '../components/LayoutWrapper';
import PatrolLogTable from '../components/PatrolLogTable';
import PatrolLogFilters, { type FilterState } from '../components/PatrolLogFilters';
import { exportPatrolLogsToCSV } from '../utils/csvExport';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

function formatTimestamp(ts: bigint): number {
  return Number(ts) / 1_000_000;
}

export default function AdminDashboardPage() {
  const { data: logs = [], isLoading, refetch, isFetching } = useGetAllPatrolLogs();
  const [filters, setFilters] = useState<FilterState>({ guardId: '', fromDate: '', toDate: '' });

  const guardIds = useMemo(() => {
    return [...new Set(logs.map(l => l.guardId))].sort();
  }, [logs]);

  const filteredLogs = useMemo(() => {
    return logs.filter((log: PatrolLog) => {
      if (filters.guardId && !log.guardId.toLowerCase().includes(filters.guardId.toLowerCase())) {
        return false;
      }
      const logMs = formatTimestamp(log.timestamp);
      if (filters.fromDate) {
        const from = new Date(filters.fromDate).getTime();
        if (logMs < from) return false;
      }
      if (filters.toDate) {
        const to = new Date(filters.toDate).getTime() + 86400000; // include full day
        if (logMs > to) return false;
      }
      return true;
    });
  }, [logs, filters]);

  const handleExportCSV = () => {
    exportPatrolLogsToCSV(filteredLogs);
  };

  return (
    <AdminRouteGuard>
      <LayoutWrapper showAdminNav>
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-2.5 rounded-sm">
                <LayoutDashboard className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="font-barlow-condensed font-bold text-2xl text-foreground uppercase tracking-wide">
                  Patrol Log Dashboard
                </h1>
                <p className="text-muted-foreground text-sm">
                  View and analyze all patrol submissions
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
                disabled={isFetching}
                className="gap-2 h-10 border-border"
              >
                <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button
                size="sm"
                onClick={handleExportCSV}
                disabled={filteredLogs.length === 0}
                className="gap-2 h-10 font-semibold uppercase tracking-wide"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Total Logs', value: logs.length },
              { label: 'Filtered', value: filteredLogs.length },
              { label: 'Guards Active', value: guardIds.length },
              {
                label: 'Incidents',
                value: filteredLogs.filter(l => l.incidents.length > 0).length,
              },
            ].map(stat => (
              <div key={stat.label} className="industrial-card p-4">
                <div className="text-2xl font-barlow-condensed font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <PatrolLogFilters filters={filters} onChange={setFilters} guardIds={guardIds} />

          {/* Table */}
          <div className="industrial-card overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <span className="font-barlow-condensed font-bold text-sm uppercase tracking-widest text-foreground">
                Patrol Logs
              </span>
              <Badge variant="outline" className="text-xs border-border text-muted-foreground">
                {filteredLogs.length} record{filteredLogs.length !== 1 ? 's' : ''}
              </Badge>
            </div>
            {isLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <PatrolLogTable logs={filteredLogs} />
            )}
          </div>
        </div>
      </LayoutWrapper>
    </AdminRouteGuard>
  );
}
