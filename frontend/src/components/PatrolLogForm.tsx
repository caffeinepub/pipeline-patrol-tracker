import React, { useState, useEffect } from 'react';
import { MapPin, Loader2, Navigation, AlertTriangle, Users, Shield, Building2, Wrench, CheckSquare, FileText } from 'lucide-react';
import { useSubmitPatrolLog } from '../hooks/useQueries';
import { type PatrolLog } from '../backend';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

const UNUSUAL_ACTIVITY_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'suspicious_persons_vehicles', label: 'Suspicious Persons/Vehicles' },
  { value: 'unauthorized_access', label: 'Unauthorized Access' },
  { value: 'other', label: 'Other (specify below)' },
];

const INCIDENT_OPTIONS = [
  { id: 'damage_pipeline', label: 'Damage to Pipeline/Facilities' },
  { id: 'missing_items', label: 'Missing Items from RoW' },
  { id: 'other_security', label: 'Other Security Concerns' },
];

interface PatrolLogFormProps {
  guardId: string;
  onSuccess: () => void;
}

export default function PatrolLogForm({ guardId, onSuccess }: PatrolLogFormProps) {
  const [timestamp] = useState(() => new Date().toISOString());
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState('');

  const [unusualActivityType, setUnusualActivityType] = useState('none');
  const [unusualActivityDetails, setUnusualActivityDetails] = useState('');

  const [villagerCount, setVillagerCount] = useState('');
  const [villagerTopics, setVillagerTopics] = useState('');
  const [policeDetails, setPoliceDetails] = useState('');
  const [sarpanchDetails, setSarpanchDetails] = useState('');

  const [selectedIncidents, setSelectedIncidents] = useState<string[]>([]);
  const [incidentNotes, setIncidentNotes] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  const [formError, setFormError] = useState('');

  const submitLog = useSubmitPatrolLog();

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }
    setLocationLoading(true);
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude.toFixed(6));
        setLongitude(position.coords.longitude.toFixed(6));
        setLocationLoading(false);
      },
      (error) => {
        setLocationLoading(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('Location permission denied. Please enter coordinates manually.');
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError('Location unavailable. Please enter coordinates manually.');
            break;
          case error.TIMEOUT:
            setLocationError('Location request timed out. Please try again.');
            break;
          default:
            setLocationError('Unable to get location. Please enter coordinates manually.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const toggleIncident = (id: string) => {
    setSelectedIncidents(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (!latitude || !longitude || isNaN(lat) || isNaN(lng)) {
      setFormError('Please provide valid GPS coordinates (latitude and longitude).');
      return;
    }

    const log: PatrolLog = {
      timestamp: BigInt(new Date(timestamp).getTime()) * BigInt(1_000_000),
      guardId,
      latitude: lat,
      longitude: lng,
      unusualActivityType,
      unusualActivityDetails: unusualActivityType === 'other' ? unusualActivityDetails : '',
      villagerInteractionCount: BigInt(parseInt(villagerCount) || 0),
      villagerTopics,
      policeInteractionDetails: policeDetails,
      sarpanchInteractionDetails: sarpanchDetails,
      incidents: selectedIncidents,
      incidentNotes,
      additionalNotes,
    };

    try {
      await submitLog.mutateAsync(log);
      onSuccess();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to submit patrol log.';
      setFormError(msg);
    }
  };

  const SectionHeader = ({ icon: Icon, title }: { icon: React.ElementType; title: string }) => (
    <div className="flex items-center gap-2 mb-4">
      <div className="bg-primary/20 p-1.5 rounded-sm">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <h3 className="font-barlow-condensed font-bold text-base uppercase tracking-widest text-foreground">
        {title}
      </h3>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {formError && (
        <Alert variant="destructive" className="border-destructive/50 bg-destructive/10">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}

      {/* Timestamp & Guard ID */}
      <div className="industrial-card p-4 space-y-4">
        <SectionHeader icon={FileText} title="Log Details" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Timestamp (Auto)
            </Label>
            <Input
              value={new Date(timestamp).toLocaleString()}
              readOnly
              className="h-11 bg-muted border-border text-muted-foreground cursor-not-allowed text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Guard ID
            </Label>
            <Input
              value={guardId}
              readOnly
              className="h-11 bg-muted border-border text-muted-foreground cursor-not-allowed text-sm font-semibold"
            />
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="industrial-card p-4 space-y-4">
        <SectionHeader icon={MapPin} title="Location" />
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="latitude" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Latitude
            </Label>
            <Input
              id="latitude"
              type="number"
              step="any"
              value={latitude}
              onChange={e => setLatitude(e.target.value)}
              placeholder="e.g. 28.6139"
              className="h-11 bg-secondary border-border text-foreground"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="longitude" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Longitude
            </Label>
            <Input
              id="longitude"
              type="number"
              step="any"
              value={longitude}
              onChange={e => setLongitude(e.target.value)}
              placeholder="e.g. 77.2090"
              className="h-11 bg-secondary border-border text-foreground"
            />
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={handleGetLocation}
          disabled={locationLoading}
          className="w-full h-11 gap-2 border-primary/50 text-primary hover:bg-primary/10 font-semibold uppercase tracking-wide text-sm"
        >
          {locationLoading ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Getting Location...</>
          ) : (
            <><Navigation className="h-4 w-4" /> Use Current GPS Location</>
          )}
        </Button>
        {locationError && (
          <p className="text-destructive text-sm flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 flex-shrink-0" />
            {locationError}
          </p>
        )}
      </div>

      {/* Unusual Activity */}
      <div className="industrial-card p-4 space-y-4">
        <SectionHeader icon={AlertTriangle} title="Unusual Activity" />
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Activity Type
          </Label>
          <Select value={unusualActivityType} onValueChange={setUnusualActivityType}>
            <SelectTrigger className="h-11 bg-secondary border-border text-foreground">
              <SelectValue placeholder="Select activity type" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {UNUSUAL_ACTIVITY_OPTIONS.map(opt => (
                <SelectItem key={opt.value} value={opt.value} className="text-foreground">
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {unusualActivityType === 'other' && (
          <div className="space-y-1.5">
            <Label htmlFor="activityDetails" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Describe the Activity
            </Label>
            <Textarea
              id="activityDetails"
              value={unusualActivityDetails}
              onChange={e => setUnusualActivityDetails(e.target.value)}
              placeholder="Describe the unusual activity in detail..."
              rows={3}
              className="bg-secondary border-border text-foreground resize-none"
            />
          </div>
        )}
      </div>

      {/* Interactions */}
      <div className="industrial-card p-4 space-y-5">
        <SectionHeader icon={Users} title="Interactions" />

        {/* Villagers */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-sm font-semibold text-foreground uppercase tracking-wide">Villagers</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="villagerCount" className="text-xs text-muted-foreground uppercase tracking-wide">
                Count
              </Label>
              <Input
                id="villagerCount"
                type="number"
                min="0"
                value={villagerCount}
                onChange={e => setVillagerCount(e.target.value)}
                placeholder="0"
                className="h-11 bg-secondary border-border text-foreground"
              />
            </div>
            <div className="space-y-1.5 col-span-2 sm:col-span-1">
              <Label htmlFor="villagerTopics" className="text-xs text-muted-foreground uppercase tracking-wide">
                Topics Discussed
              </Label>
              <Input
                id="villagerTopics"
                value={villagerTopics}
                onChange={e => setVillagerTopics(e.target.value)}
                placeholder="Brief summary of topics..."
                className="h-11 bg-secondary border-border text-foreground"
              />
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Police */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-sm font-semibold text-foreground uppercase tracking-wide">Police</span>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="policeDetails" className="text-xs text-muted-foreground uppercase tracking-wide">
              Meeting Details
            </Label>
            <Textarea
              id="policeDetails"
              value={policeDetails}
              onChange={e => setPoliceDetails(e.target.value)}
              placeholder="Details of interaction with police..."
              rows={2}
              className="bg-secondary border-border text-foreground resize-none"
            />
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Sarpanch */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-sm font-semibold text-foreground uppercase tracking-wide">Sarpanch</span>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sarpanchDetails" className="text-xs text-muted-foreground uppercase tracking-wide">
              Meeting Details
            </Label>
            <Textarea
              id="sarpanchDetails"
              value={sarpanchDetails}
              onChange={e => setSarpanchDetails(e.target.value)}
              placeholder="Details of interaction with sarpanch..."
              rows={2}
              className="bg-secondary border-border text-foreground resize-none"
            />
          </div>
        </div>
      </div>

      {/* Incidents */}
      <div className="industrial-card p-4 space-y-4">
        <SectionHeader icon={Wrench} title="Incidents / Damage" />
        <div className="space-y-3">
          {INCIDENT_OPTIONS.map(incident => (
            <label
              key={incident.id}
              className="flex items-center gap-3 p-3 rounded-sm bg-secondary/50 border border-border cursor-pointer hover:bg-secondary transition-colors touch-target"
            >
              <Checkbox
                id={incident.id}
                checked={selectedIncidents.includes(incident.id)}
                onCheckedChange={() => toggleIncident(incident.id)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm font-medium text-foreground">{incident.label}</span>
            </label>
          ))}
        </div>
        {selectedIncidents.length > 0 && (
          <div className="space-y-1.5">
            <Label htmlFor="incidentNotes" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Incident Notes
            </Label>
            <Textarea
              id="incidentNotes"
              value={incidentNotes}
              onChange={e => setIncidentNotes(e.target.value)}
              placeholder="Describe the incidents in detail..."
              rows={3}
              className="bg-secondary border-border text-foreground resize-none"
            />
          </div>
        )}
      </div>

      {/* Additional Notes */}
      <div className="industrial-card p-4 space-y-3">
        <SectionHeader icon={FileText} title="Additional Notes" />
        <Textarea
          value={additionalNotes}
          onChange={e => setAdditionalNotes(e.target.value)}
          placeholder="Any other observations or notes..."
          rows={3}
          className="bg-secondary border-border text-foreground resize-none"
        />
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={submitLog.isPending}
        className="w-full h-14 text-base font-bold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-amber-sm"
      >
        {submitLog.isPending ? (
          <>
            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            Submitting Log...
          </>
        ) : (
          <>
            <CheckSquare className="h-5 w-5 mr-2" />
            Submit Patrol Log
          </>
        )}
      </Button>
    </form>
  );
}
