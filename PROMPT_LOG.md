# PROMPT_LOG.md — AI Usage and Prompt Engineering Log

**Project:** Barangay Community Announcement Board  
**AI assistant:** ChatGPT  
**Purpose:** Record AI assistance used during planning, implementation, and documentation.

> Keep this log truthful. Add a separate numbered entry for every AI prompt used, including follow-up prompts. Do not claim a test passed until you have run it yourself. The validation fields below are intentionally marked pending where no manual test has yet been performed.

---

## Prompt Entry 01 — Community problem and project selection

**Objective:** Select a small community problem and a feasible web-app concept.

**Role:** Senior software engineer and requirements analyst.

**Prompt used:**

> Act as a senior software engineer with extensive project experience. Help me choose a real problem in my community that can be solved by a small web app. The assignment requires one HTML page, localStorage, a clear FR-01, and a small scope. Explain the problem, target users, proposed solution, and one main feature.

**Output summary:** The selected concept was a Community Announcement Board, later scoped to a barangay. The proposed core feature is announcement management.

**Decision:** Proceed with a single-page barangay announcement board.

**Validation status:** Pending confirmation of the specific barangay context by the student. No interviews or community survey are claimed.

---

## Prompt Entry 02 — Functional requirement and project scope

**Objective:** Define a testable FR-01 and keep the scope aligned with the assignment.

**Role:** Senior business analyst and software requirements engineer.

**Prompt used:**

> Based on the Barangay Community Announcement Board, write one clear and testable FR-01. Include the user action, required announcement fields, validation, localStorage persistence, display behavior, and acceptance criteria. Keep it within one HTML page using HTML, CSS, vanilla JavaScript, and localStorage. Clearly state limitations such as no cross-device synchronization.

**Output summary:** FR-01 covers creating an announcement with title, description, category, and date; validating required fields; saving and displaying records; and editing or deleting records.

**Decision:** Use announcement management as the one main feature. Search, category filtering, and sorting are supporting ways to find notices.

**Validation status:** Pending student review against the instructor's activity form.

---

## Prompt Entry 03 — Single-page application implementation

**Objective:** Build the working application within the technical restrictions.

**Role:** Senior frontend engineer.

**Prompt used:**

> Build a responsive, accessible, single-page Barangay Community Announcement Board in one `index.html` file. Use embedded CSS and vanilla JavaScript only. Use localStorage for persistence. Implement create, view, edit, delete, required-field validation, search, category filtering, sorting, empty states, and clear storage limitations. Use safe DOM text rendering rather than inserting user-entered strings as HTML. Do not add a backend, framework, database, login, or external dependency.

**Output summary:** A single-file application was created with an announcement form, announcement cards, category tags, summary counts, search/filter/sort controls, localStorage persistence, edit/delete actions, and a prototype limitation notice.

**Decision:** Keep all application code in `index.html` to satisfy the one-page requirement.

**Validation status:** Pending manual browser testing using `docs/TESTING_CHECKLIST.md`.

---

## Prompt Entry 04 — Project documentation

**Objective:** Prepare project documentation consistent with the implemented prototype.

**Role:** Senior technical writer and software documentation reviewer.

**Prompt used:**

> Prepare a README, one-page project brief, testing checklist, demonstration script, and GitHub workflow for the implemented Barangay Community Announcement Board. Document only features present in the code. Explain that localStorage is browser-specific and that there is no authentication or cross-device synchronization. Do not invent GitHub activity, test results, community research, or a barangay name.

**Output summary:** README, project brief, testing checklist, demo script, and GitHub workflow guidance were prepared. The barangay name remains generic because the student has not supplied its actual name.

**Decision:** Use these documents as the initial submission package and update them after manual testing and repository setup.

**Validation status:** Pending student review and completion of actual GitHub workflow.

---

## Ongoing prompt log instructions

For every later AI prompt, add a new entry with:
1. Prompt number and title.
2. Objective.
3. Role assigned to the AI (if any).
4. Exact prompt text used.
5. Short summary of the actual response.
6. Decision: accepted, modified, or rejected.
7. Validation performed by the student and actual result.

Do not combine several separate prompts into one entry. Do not record an AI suggestion as a completed implementation or a test as passed until verified.
