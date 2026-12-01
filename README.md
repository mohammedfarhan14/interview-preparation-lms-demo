# Interview Preparation LMS — Demo

A frontend-functional demonstration of the proposed Interview Preparation Learning Management System.

## Demo status
This is a proposal/demo build, not the production LMS. Authentication, role switching, course editing, bookmarks, progress and content management are simulated in the browser and persisted in localStorage. No production backend, server-side authorization, secure object storage, or real multi-user synchronization is included.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Demo access
The landing screen provides role-based demo entry for Tutor, Student and Admin. No real credentials are required.

## Demo tour
1. Enter as Tutor, create or edit a course, add modules and resources, then publish it.
2. Switch to Student to discover courses, open lessons, bookmark resources and update learning progress.
3. Switch to Admin to review users and moderate course visibility.
4. Refresh the page to see local demo state persist.

## Scope mapping
Implements the UI and browser-side demonstration flows described in the accompanying client proposal: tutor course/module/resource management; student course discovery, resource access, bookmarks and basic progress; and a recommended admin moderation view.

## Production implementation remains separate
Production delivery still requires FastAPI APIs, PostgreSQL, secure authentication and authorization, validated uploads, private object storage, deployment, testing and client-approved enrollment/access rules. This repository must not be represented as production-ready.

## Stack
React, TypeScript, Vite, Tailwind CSS, React Router, Lucide icons and browser localStorage.
