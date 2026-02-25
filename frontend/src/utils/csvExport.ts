import { type PatrolLog } from '../backend';

function escapeCSV(value: string | number | bigint | boolean): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  return new Date(ms).toLocaleString();
}

export function exportPatrolLogsToCSV(logs: PatrolLog[], filename?: string): void {
  const headers = [
    'Timestamp',
    'Guard ID',
    'Latitude',
    'Longitude',
    'Unusual Activity Type',
    'Unusual Activity Details',
    'Villager Interaction Count',
    'Villager Topics',
    'Police Interaction Details',
    'Sarpanch Interaction Details',
    'Incidents',
    'Incident Notes',
    'Additional Notes',
  ];

  const rows = logs.map(log => [
    escapeCSV(formatTimestamp(log.timestamp)),
    escapeCSV(log.guardId),
    escapeCSV(log.latitude),
    escapeCSV(log.longitude),
    escapeCSV(log.unusualActivityType),
    escapeCSV(log.unusualActivityDetails),
    escapeCSV(Number(log.villagerInteractionCount)),
    escapeCSV(log.villagerTopics),
    escapeCSV(log.policeInteractionDetails),
    escapeCSV(log.sarpanchInteractionDetails),
    escapeCSV(log.incidents.join('; ')),
    escapeCSV(log.incidentNotes),
    escapeCSV(log.additionalNotes),
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const ts = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  link.href = url;
  link.download = filename || `patrol-logs-${ts}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
