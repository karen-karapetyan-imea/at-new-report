# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Обязательные правила

- **Язык:** всегда отвечай пользователю на русском языке, кириллицей. Это относится ко всем ответам в этом проекте, независимо от языка вопроса (в том числе если вопрос написан транслитом).
- **Git делает только пользователь:** никогда не выполняй `git push`, `git commit` и любые другие команды, которые меняют состояние репозитория: `add`, `merge`, `rebase`, `reset`, `checkout`/`switch`, `branch`, `stash`, `tag`, `pull`. Не предлагай их выполнить и не спрашивай разрешения. Закончив работу, оставляй изменения незакоммиченными в рабочей директории. Разрешены только команды чтения: `git status`, `git diff`, `git log`, `git show`.

## Project

ArtyTraders frontend: a React 19 + TypeScript + Vite SPA for art trading, portfolio tracking, and artwork management, built on MUI.

## Commands

```bash
npm install
npm run dev              # Vite dev server on http://localhost:3001 (opens the browser)
npm run build            # tsc -b && vite build, outputs to dist/
npm run preview          # Serve the production build
npm run lint             # ESLint on the whole repo
npx eslint src/pages/Artworks   # Lint one path
npx tsc --noEmit -p .    # Type-check only
```

There is no test framework and there are no tests. Verify changes with the type-check, lint, and by running the app. Prettier is configured in `.prettierrc.json` (110 columns) but is not a project dependency and has no script.

Copy the variable names from the README into a gitignored `.env`: `VITE_BASE_URL` (API base URL) and `VITE_STRIPE_PUBLISH_KEY`. `VITE_BASE_URL` must end with `/`, because `refreshTokenPost` builds its URL as `${BASE_URL}api/v1/auth/refresh`.

## Architecture

### Routing and providers

Routes are declared as JSX fragments in `src/routes/` (`PrivateRoutes.tsx`, `AuthRoutes.tsx`) and spread into `<Routes>` in `src/App.tsx`. Every page is lazy-loaded through `src/routes/LazyLoadPages.tsx`, so a new page needs an entry there plus a route. Treat the route files as the source of truth; the route list in the README is incomplete.

- `PrivateRoute` requires `token` and `workspaceId` in localStorage and redirects to `/onboarding` until `isOnboarded === 'true'`.
- `AuthRoute` sends logged-in users to `/dashboard`.
- `Layout` renders the app shell (`AppDrawer` plus `<Outlet />`). On mount it loads the user and workspaces in parallel, sets `currentWorkspaceUserRole`, and handles the onboarding-required 403. Its `<Outlet />` sits inside a `Suspense`, so lazy pages under it need no wrapper of their own; routes outside `Layout` use `LazyComponent` from `SuspenseWrapper`.
- `/invitations/:invitationId` sits outside both groups and is reachable whether or not the user is logged in.

Providers are scoped per route, not global. Only `ThemeContextProvider` wraps the whole app. `OrganizationContextProvider` exists only under the private `Layout` route, `ArtyContextProvider` is mounted separately for each route group, and `SingleArtworkContextProvider` and `SingleVerificationContextProvider` wrap their single pages. Multi-step flows keep their own local context, for example `ModalContentContext` in the new-authentication modal.

### API layer

Each file in `src/services/` is one API domain and exports functions that call `createAxiosInstance()` from `src/api/axios.ts`. Call it per request and never cache the instance, because it reads `Authorization` (`token`) and `X-Workspace-Id` (`workspaceId`) from localStorage when it is created.

Service functions wrap the call in `try/catch` and rethrow, and return the axios response, so callers destructure `{ data }`. Pages call services directly; there is no data-fetching library. A typical page keeps `isPageLoading` and data in `useState`, fetches in `useEffect`, and refetches through a `reloadPage` flag that child modals set (see `src/pages/Artworks/index.tsx`). Errors are handled at the call site with `console.error(error)` and `toast.error(...)`.

A 401 response triggers a refresh through `checkIsAuthorized` in `src/utils/index.ts`, then retries the request. A failed refresh clears localStorage and reloads the page.

There are no WebSockets. The only polling of the API is `ChatSection` in `SingleTracking`, every 15 seconds while the tab is visible.

### Payments

Credit and plan purchases live in `src/pages/Payment`, where Stripe Elements is used to attach cards. Get the Stripe instance from `getStripe()` in `src/utils/index.ts`: it imports `@stripe/stripe-js` dynamically and reuses one promise. Do not import `@stripe/stripe-js` statically from shared code, or Stripe loads on every page. Authentications pay through a backend-issued `checkoutUrl` (a full-page redirect) and come back on the `/success` and `/fail` routes, so anything needed after payment must not rely on in-memory state.

### Session state

All session state lives in localStorage: `token`, `refreshToken`, `workspaceId`, `userId`, `isOnboarded`, `isDrawerOpen`, plus the theme under `app-theme`. API data is scoped to the current workspace by the `X-Workspace-Id` header.

Workspace roles are `OWNER`, `ADMINISTRATOR`, `MANAGER`, and `VIEWER` in `src/constants/index.ts`. Role gating is done per feature: write actions use `disabled={currentWorkspaceUserRole === VIEWER}` on the button, and `PaymentRouteGuard` renders NotFound for managers and viewers. A new write action needs this check too.

Google sign-in completes in `IntegrationGooglePage`, which signals the waiting `LoginForm` or `RegistrationPage` over the `broadcast-channel` channel named `Google`.

### Styling

Styling is almost entirely MUI `sx` props. CSS modules (`*.module.scss`) appear in only a few components.

Themes are in `src/globalStyles/theme/`. `src/globalStyles/colors.ts` holds the palette, and `NewColors()` returns it for the current mode. It reads the mode from localStorage at call time, so call it during render, not at module level. Some existing module-level style objects (`closeIconStyles` in `CommonModal`, `AlternativeButtonStyles` in `src/constants/index.ts`) break this rule and keep the colors from page load after a theme toggle; `AlternativeButtonWithBorderStyles` shows the safe function form. MUI `cssVariables` is on, so `var(--mui-palette-*)` is also available.

`SingleTracking` forces dark mode on mount by toggling the theme, and that choice persists after leaving the page.

## Shared building blocks

Reuse these before writing new ones:

- **Modals:** `CommonModal` (`modalContent`, `open`, `setOpenModal`, `width`) for content, `CommonDialog` for short dialogs. Both are in `src/common/components/UI-Components/`.
- **Text inputs:** `TextFieldController` binds a MUI `TextField` to React Hook Form through `control` and `fieldName`.
- **Loading:** `LayoutLoader` for page-level loading, and the skeletons in `UI-Components/PageSkeletons` (`TableSkeleton`, `DashboardSkeleton`, `CardGridSkeleton`, `ArtworkReportSkeleton`) for pages with a known layout.
- **Animation:** `src/common/motion` holds the shared pieces. `enterSx(...)` returns `sx` for the CSS enter animations whose keyframes are in `src/index.css`, `DURATION`, `EASE` and `cssEase` are the timing tokens, and `AnimatedNumber`, `RevealGroup` and `PageTransition` are components. Check `prefersReducedMotion()` before starting an animation from JavaScript.
- **Hooks:** `useDidUpdate` (an effect that skips the first render) is used for reload flags, `useImagePreview` for image previews, and `useImagePreload` to know when a CSS background image has loaded.
- **Icons:** prefer `@phosphor-icons/react`. Custom SVGs are imported with `?react` and re-exported from `src/assets/index.tsx`.
- **Dates:** prefer `date-fns`; `dayjs` appears in only a few files.
- **Charts:** MUI X Charts is the common choice; the SingleTracking price chart (`ChartPart/Chart`) is custom SVG.

Not everything in the tree is in use. `useDebounce`, `useExitPrompt`, `useClickOutside`, and `useCustomCursor` are not imported by pages or shared components, and the `*_PLAN` constants in `src/constants/index.ts` are unreferenced.

## Conventions and gotchas

- **Imports:** `src/` code imports with `/src/...` or relative paths. Use only those. `/src/*` is the only path in `tsconfig.json`. The `@` alias is defined in `vite.config.ts` but not in `tsconfig.json`, so it fails the type-check.
- **Lint-driven ordering:** `perfectionist` warns unless imports, object keys, JSX props, and type members are sorted by line length, longest first. Follow this in new code; it is why the code looks unusually ordered. `npx eslint <path> --fix` applies it.
- **`OrganizationContext` memoization:** its value is memoized on `[userInfo]` only. Changes to `workspacesData` or `currentWorkspaceUserRole` do not reach consumers until `userInfo` also changes. `Layout` works today because it calls `setUserInfo` after the other setters.
- **`isMobile` is not reactive:** `ArtyContext` computes it once when the provider mounts and nothing updates it, so it ignores window resizes. Use `useMediaQuery` or responsive `sx` values when the layout must react to width.
- **Page structure:** single-entity pages (`SingleArtworkPage`, `SingleTracking`, `SingleVerification`, `SingleTransaction`) are the largest areas of the code and are split into many section folders. `SingleTransaction` renders a different page per status (`PaymentPage`, `UnderReviewPage`, `VerifiedPage`, `RejectedPage`, `ReplayPage`).
- **Forms:** React Hook Form with Yup. Shared schemas are in `src/constants/validationSchemas.ts`.
- **Non-ASCII filename:** `src/pages/SingleArtworkPage/SuggestionsSection/ArtyТradersMarketplace.tsx` contains a Cyrillic `Т`. Reference it by glob or copy the name; do not retype it.

## Deployment

`bitbucket-pipelines.yml` runs only on pushes to the `prod` branch: it builds on Node 26, syncs `dist/` to S3 with `--delete` (every file except `index.html` cached as immutable, including the unhashed `favicon.svg`), uploads `index.html` uncached, then purges the Cloudflare cache. The sync removes the previous build's files before the new `index.html` is uploaded. `VITE_*` values come from pipeline variables at build time.
