# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

**Opportune** is a job board web application with two user roles: **Jobseekers** (candidates) and **Employers**. This repo is the React frontend; it talks to a separate backend API (default `http://localhost:9000/api`, configured via `VITE_API_BASE_URL` in `.env`).

## Commands

- **Dev server:** `npm run dev` (Vite with HMR)
- **Build:** `npm run build`
- **Lint:** `npm run lint` (ESLint, flat config)
- **Preview production build:** `npm run preview`

There is no test framework configured in this project.

## Tech Stack

- React 19 with Vite 7 (JSX, no TypeScript)
- React Router v7 (`react-router-dom`) for client-side routing
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin + PostCSS)
- `react-select` for dropdowns (LocationSelector uses `react-select/async`)
- Global base styles in `src/index.css` — includes custom styling for buttons, inputs, checkboxes, and `react-select` via `.react-select__*` class overrides

## Architecture

### Routing & Auth

`src/App.jsx` defines all routes using `BrowserRouter` + `Routes`. Routes are wrapped with:
- `PublicRoute` — redirects authenticated users to their dashboard based on `lastActiveRole` (stored in localStorage)
- `ProtectedRoute` — redirects unauthenticated users to `/sign-in`

Authentication is token-based via localStorage (`token` and `lastActiveRole` keys). Auth helpers live in `src/utils/Auth.jsx`.

### API Configuration

`src/config/api.js` exports `AUTH_API` and `JOBSEEKER_API` base URLs, derived from `VITE_API_BASE_URL`. API calls use `fetch` directly (no axios). Auth tokens are passed as `Authorization: Bearer <token>` headers.

### Pages

Pages live in `src/pages/` grouped by feature:
- `signin/` — SignInPage, ForgotPasswordPage, ResetPasswordPage
- `onboarding/` — OnBoardingPage (role selection: Hiring vs Jobseeking)
- `jobseeker-profile/` — EditJobseekerProfilePage (profile form), JobseekerProfilePage (view)
- `employer-dashboard/` — EmployerDashboardPage (stub)
- `home/` — HomePage (landing)

### Components

Reusable form components in `src/components/`:
- `Header` — fixed top nav, shows logout on hover when authenticated
- `DateOfBirth`, `Gender`, `PhoneInput`, `LocationSelector`, `LinkInputList` — form field components used by the profile editor
- `Experience`, `Position`, `Project` — nested form components for jobseeker work history

### Data Models

`src/models/` contains static option sets and form templates:
- `profileTemplates.jsx` — factory functions (`emptyExperience`, `emptyPosition`, `emptyProject`, `emptyProfile`) for initializing nested form state
- `countryOptions.js`, `dateOptions.jsx`, `ethnicityOptions.jsx` — dropdown option arrays

### Conventions

- Components use named exports; some also have a default export — be consistent with the existing file when modifying
- Form state is managed via `useState` at the page level and passed down as props
- `handleEnterKey` utility (`src/utils/handleEnterKey.jsx`) enables Enter-key navigation between form fields, with special handling for react-select menus
- The design system is black-and-white minimalist; base font is Times New Roman (set in `index.css`)
- ESLint rule: `no-unused-vars` ignores variables starting with an uppercase letter or underscore (`varsIgnorePattern: '^[A-Z_]'`)
