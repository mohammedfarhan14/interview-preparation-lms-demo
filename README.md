# Prepwise — Interview Preparation LMS Demo

A polished, frontend-functional product demonstration aligned to the supplied Interview Preparation LMS proposal.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/mohammedfarhan14/interview-preparation-lms-demo.git
cd interview-preparation-lms-demo
npm install
npm run dev
```

Open the Vite URL shown in your terminal.

## Demo roles

The welcome screen lets you enter as:
- **Student** — course discovery, curriculum, lesson view, bookmarks and progress.
- **Tutor** — dashboard, course create/edit/delete, publish/unpublish, curriculum modules/topics and learning resources.
- **Admin** — sample user overview and course visibility moderation.

No real credentials are required. Use the role selector in the top-right to switch roles after entering.

## Suggested client walkthrough

1. Start on the welcome screen and explain the three role entry points.
2. Enter as Tutor. Create a course, publish it, open **Manage curriculum**, add a module and lesson, and attach a resource.
3. Switch to Student. Find the published course, open its curriculum, enter a lesson, bookmark a resource and mark the lesson complete.
4. Open **My learning** and **Bookmarks** to show the learner's personal workspace.
5. Switch to Admin and demonstrate course visibility controls.

## Demo data and persistence

The initial catalogue is seeded with interview-preparation courses. Changes to courses, bookmarks, completion and role selection are stored in this browser's localStorage. A local file selected in the resource form is read into browser-local demo data and is not uploaded to a server. Data is not shared between browsers or users.

Use **Clear site data** in browser settings (or remove the `prepwise-demo-state-v1`, `prepwise-demo-role-v1`, and `prepwise-demo-intro-seen` localStorage entries) to reset the demo to its initial state.

## Scope and limitations — please read

This is a **frontend demonstration**, not a production LMS. Demo role switching is not authentication. localStorage is not a database. Browser-side visibility is not authorization. Local file selection is not secure upload or object storage. Demo stats and sample users are illustrative. Some seeded PDF paths are placeholders and should be replaced with approved sample files before the client presentation.

Production delivery still requires the agreed FastAPI backend, PostgreSQL persistence, secure authentication and server-side role/access enforcement, validated uploads, private object storage, enrollment rules, deployment, backups, monitoring, and integration/acceptance testing. Payment, quizzes, AI interview practice, certificates, live classes, chat and other phase-two items are not represented as delivered functionality.

## Stack

React 18, TypeScript, Vite, Tailwind CSS, React Router, Lucide icons and browser localStorage.
