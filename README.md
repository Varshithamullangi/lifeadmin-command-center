# LifeAdmin Command Center

LifeAdmin Command Center is a personal operations dashboard for managing the boring but important parts of life: tasks, documents, renewals, and recoverable deleted records.

Unlike a normal todo app, this prototype treats life admin as structured workflows with deadlines, risk, backup locations, and next actions.

## Live Preview

Run a local server from this folder and open:

```text
http://127.0.0.1:5273/index.html
```

## Features

- Overview dashboard with status cards and active workflows
- Sidebar sections for Overview, Inbox, Documents, Renewals, Money, and Recently Deleted
- Add new life-admin tasks with category, status, due date, and notes
- Document Vault for passports, leases, policies, receipts, and warranties
- Renewal Radar for insurance, leases, subscriptions, IDs, and other deadlines
- Soft delete flow with Recently Deleted, Restore, and Delete forever
- Browser persistence with `localStorage`
- Mock AI triage panel that turns messy notes into suggested actions
- Responsive layout for desktop and smaller screens

## Tech Stack

- HTML
- CSS
- JavaScript
- Browser `localStorage`

## Product Thinking

The app is designed around a simple insight: personal admin is not only a list of tasks. It often includes:

- Documents that need backups
- Renewals that become stressful near the deadline
- Subscriptions and bills that create hidden money leaks
- Waiting states where someone else needs to respond
- Deleted records that should be recoverable before permanent removal

## Current Modules

### Task Board

Users can create and filter life-admin tasks by urgency, waiting state, or money impact.

### Document Vault

Users can track important documents with type, status, expiry, backup location, and next action.

### Renewal Radar

Users can track renewal deadlines with due dates, days left, risk level, category, and next action.

### Recently Deleted

Deleted tasks, documents, and renewals move to a recoverable section where they can be restored or permanently deleted.

## Next Improvements

1. Add edit buttons for tasks, documents, and renewals.
2. Build the Money section as a subscription and bill tracker.
3. Add search across all records.
4. Convert the static prototype to React or Next.js.
5. Add authentication and a real database with Supabase or Firebase.
6. Connect the messy-note parser to a real AI API.

## Portfolio Summary

LifeAdmin Command Center is a frontend product prototype that demonstrates product thinking, dashboard UI design, JavaScript state management, local persistence, and CRUD-style interactions across multiple modules.
