# Specification

## Summary
**Goal:** Build a mobile-first Pipeline Patrol Tracker web app where security guards log patrol activity and admins manage users and view logs.

**Planned changes:**
- Guard authentication: login with Guard ID + password, hashed credentials stored in Motoko backend, session persisted via local storage tokens
- Admin authentication: login via Internet Identity, admin principal stored in backend, admin-only route protection
- Patrol log entry form for guards: auto-stamped timestamp, pre-filled read-only Guard ID, manual lat/lng location fields with "Use Current Location" button (browser Geolocation API), unusual activity dropdown (Suspicious persons/vehicles, Unauthorized access, Other) with conditional free-text, interaction subsections for villagers (count + topics), police, and sarpanch, incident checkboxes (Damage to pipeline/facilities, Missing items from RoW, Other security concerns) with notes field, and optional additional notes
- Motoko backend: structured patrol log records with all required fields, submit function (guards only), retrieve-all function (admins only), stable storage
- Admin dashboard: tabular view of all patrol logs with columns for Timestamp, Guard ID, Location, Activity Type, Villager/Police/Sarpanch interactions, Incidents, Notes; filter by date range and Guard ID; CSV export of filtered rows
- Guard user management (admin): list all guard accounts, add new guard (Guard ID, display name, password), edit display name / reset password, deactivate/reactivate accounts
- Consistent industrial dark theme: deep navy/charcoal backgrounds, amber/yellow accents, white text, sturdy sans-serif, mobile-first layout with large touch targets, sticky navigation bar

**User-visible outcome:** Guards can log in and submit structured patrol reports from the field; admins can log in via Internet Identity, manage guard accounts, view all patrol logs in a filterable table, and export data as CSV.
