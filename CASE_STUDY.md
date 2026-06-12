# LifeAdmin Command Center Case Study

## Problem

People lose track of important personal responsibilities because life admin is scattered across emails, notes, folders, calendars, and memory.

Normal todo apps help with simple tasks, but they do not handle the structure behind life admin: documents, renewal deadlines, backup locations, risk levels, waiting states, and recoverable records.

## Solution

LifeAdmin Command Center is a private dashboard that organizes life responsibilities into clear operational modules:

- Task Board
- Document Vault
- Renewal Radar
- Recently Deleted
- AI-style messy note triage

The goal is to help users see what needs attention, what is safe, what is waiting, and what may become a problem soon.

## Key Features

- Users can add tasks with category, status, due date, and notes.
- Documents can be tracked by type, expiry, backup location, and risk status.
- Renewals can be tracked by due date, days left, risk, and next action.
- Deleted items are recoverable through Recently Deleted.
- Data persists in the browser using `localStorage`.
- The interface adapts across dashboard, vault, renewal, and deleted-item views.

## Design Decisions

The UI uses a command-center layout instead of a generic todo-list layout. The sidebar separates life-admin domains, while the main panel changes based on the selected module.

The project uses soft delete instead of immediate deletion because personal records can be important and accidental deletion should be reversible.

The prototype uses `localStorage` because it keeps the first version lightweight while still making the app feel real after refresh.

## Technical Notes

- Built with HTML, CSS, and vanilla JavaScript
- Uses structured arrays for tasks, documents, renewals, and deleted records
- Persists data with `localStorage`
- Uses dynamic rendering functions for module switching
- Handles create, delete, restore, and permanent delete flows

## What I Learned

- How to design a product around a specific real-life workflow
- How to manage client-side state without a framework
- How to build multi-view UI behavior with vanilla JavaScript
- How to turn a simple idea into a portfolio-ready product prototype

## Future Version

The next version would convert the project into a full-stack React or Next.js app with authentication, a real database, edit flows, search, file uploads, and an AI parser for converting messy notes into structured admin tasks.
