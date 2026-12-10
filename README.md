# Barangay Community Announcement Board

A small, responsive, single-page community web app prototype for organizing barangay notices. It uses **one HTML file**, embedded CSS, vanilla JavaScript, and browser `localStorage`—no framework, backend, database, or external service is required.

> **Important limitation:** `localStorage` is specific to a browser profile on a device. Entries do not sync to other residents' devices. This is a classroom prototype, not a production multi-user publishing service. There is no login or authorization system; do not publish private or sensitive information.

## Community problem

Barangay information may be shared through different channels such as printed notices, group chats, and word of mouth. Residents can miss updates or find it difficult to locate an earlier notice. This prototype demonstrates a simple, organized digital bulletin board for community announcements.

## Target users

- Barangay staff or representatives who prepare notices (prototype posting controls are available to anyone using the page).
- Residents who browse community information.
- Community organization representatives who share local updates.

## FR-01 — Announcement Management

**Requirement:** The system shall allow a user to create an announcement containing a title, description, category, and date. The system shall validate required fields, save the announcement in browser `localStorage`, and display saved announcements on the board. The user shall be able to edit and delete an existing announcement.

### Acceptance criteria

1. A user can enter a title, description, category, and date.
2. Required fields are validated before saving.
3. A successfully saved announcement appears on the board.
4. Saved announcements remain after refreshing the same browser.
5. A user can edit an announcement.
6. A user can delete an announcement after confirming the action.
7. Search, category filtering, and sorting work on saved announcements.

## Features

- Create, edit, and delete announcements.
- Required-field validation and length limits.
- Categories: Community, Events, Health, Public Services, and Others.
- Search by title, description, or category.
- Filter by category and sort by date or title.
- Summary counts and responsive layout.
- Persistent storage through `localStorage`.

## Technology and architecture

- **HTML:** semantic page structure and form.
- **CSS:** responsive visual layout, embedded in `index.html`.
- **Vanilla JavaScript:** validation, rendering, filtering, sorting, and CRUD actions, embedded in `index.html`.
- **Browser localStorage:** stores a JSON array under the key `barangayAnnouncementBoard.v1`.

Data flow: User → HTML form → JavaScript validation → localStorage → JavaScript rendering → announcement board.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox, or Safari).
3. Select **Create announcement**, complete the required fields, and publish.
4. Refresh the page to verify persistence.

No installation or build command is needed.

## Project files

- `index.html` — complete working application (single HTML page).
- `PROMPT_LOG.md` — AI-use log; add one entry for every AI prompt used.
- `PROJECT_BRIEF.md` — one-page project brief.
- `docs/TESTING_CHECKLIST.md` — manual test plan and result fields.
- `docs/DEMO_SCRIPT.md` — suggested 2–3 minute walkthrough.
- `docs/GITHUB_WORKFLOW.md` — suggested commit and pull-request workflow.

## Scope and limitations

This is intentionally a small prototype. It does not include account login, role-based permissions, cloud synchronization, a server, a database, notifications, or moderation. Browser storage can be cleared by the user or browser. Use fictional/sample notices during classroom demonstrations unless you have permission to publish real community information.

## Release

Suggested first release tag: `v0.1.0` after testing and documentation are complete.
