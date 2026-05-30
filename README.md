#  Job Portal Platform
A full-featured job board built with React — inspired by LinkedIn Jobs & Wuzzuf.

##  Features

| Feature | Details |
|---------|---------|
| **Authentication** | Login / Register with role-based access (jobseeker vs employer) |
| **Protected Routes** | Redirect to login if not authenticated, role check for employer pages |
| **Browse & Search** | Real-time search by title, company, skill, or location |
| **Filters** | Job type, work mode, experience level |
| **Pagination** | 5 jobs per page with prev/next navigation |
| **Job Details** | Full job info + requirements + tech stack |
| **Apply** | One-click apply, persisted in localStorage |
| **Create Job** | Employer-only form with validation |
| **Dashboard** | Role-based: seeker sees applied jobs, employer sees postings |
| **Dark Mode** | System-preference aware, toggled via Navbar, persisted |
| **Skeleton Loading** | Shimmer cards while data loads |
| **Error + Empty States** | Graceful UI for every edge case |

##  Tech Stack

- **React 18** — UI library
- **React Router v6** — routing + protected routes
- **TanStack React Query v5** — async data, caching, mutations
- **Context API** — auth state + theme state
- **Tailwind CSS** — styling + dark mode
- **Vite** — build tool

##  Project Structure

```
src/
├── context/
│   ├── AuthContext.jsx    # isLoggedIn, login(), logout()
│   └── ThemeContext.jsx   # isDark, toggleTheme()
├── hooks/
│   ├── useJobs.jsx         # useJobs, useJob, useCreateJob, useApplyJob
│   ├── useFilters.jsx      # search + filter + pagination logic
│   └── useAuthMutations.jsx # useLogin, useRegister
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.jsx
│   ├── layout/
│   │   └── Layout.jsx
│   ├── ui/
│   │   └── Badge.jsx
│   │   └── Button.jsx
│   │   └── Card.jsx
│   │   └── EmptyState.jsx
│   │   └── ErrorState.jsx
│   │   └── Input.jsx
│   │   └── Select.jsx
│   │   └── Textarea.jsx
│   │   └── Spinner.jsx
│   │   └── StatCard.jsx
│   │   └── SkeletonCard.jsx
│   └── jobs/
│       ├── JobCard.jsx
│       ├── FilterSidebar.jsx
│       └── Pagination.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── JobsPage.jsx
│   ├── JobDetailPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── CreateJobPage.jsx
│   └── DashboardPage.jsx
├── data/
│   └── mockData.js        # Mock jobs, users, fake API functions
├── App.jsx                # Router config
└── main.jsx               # Entry point + Providers
```
## ScreenShot

[!Home Page](/design/light-mode.png)
[!Home Page](/design/dark-mode.png)
[!Register Page](/design//register.png)
[!Register Error Or Handle Formik And Yup Page](/design//error-register.png)
[!Login Page](/design/login.png)
[!Login Error Or Handle Formik And Yup Page](/design/error-login.png)
[!Filteration Jobs](/design/filterationJobs.png)
[!Applied Job](/design/appliedJob.png)
[!Details Job](/design/detailsJob.png)
[!Empty Dashboard](/design/emptydashvbaord.png)
[!Dashboard Seeker](/design/dashboard-seeker.png)
[!Dashboard Employer](/design/dashbaordEmployer.png)
[!Tablet Design](/design/tablet.png)
[!mobile Design](/design/mobile.png)
[!Sign Account](/design/sign.png)


## Getting Started

```bash
npm install
npm run dev
```

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Job Seeker | ahmed@example.com | Ahmed1234 |
| Employer | sara@example.com | Sara1234 |

##  Connect Real Backend

Replace functions in `src/data/mockData.js`:

```js
export const api = {
  getJobs: () => axios.get('/api/jobs').then(r => r.data),
  login:   (email, password) => axios.post('/api/auth/login', { email, password }).then(r => r.data),
  // ...
}
```
 
