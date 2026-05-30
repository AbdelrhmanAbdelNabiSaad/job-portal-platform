
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './Components/Layout/Layout'
import RegisterPage from './Pages/RegisterPage'
import LoginPage from './Pages/LoginPage'
import HomePage from './Pages/HomePage'
import JobsPage from './Pages/JobsPage'
import JobDetailPage from './Pages/JobDetailPage'
import DashboardPage from './Pages/DashboardPage'
import CraeteJobPage from './Pages/CreateJobPage'
import ProtectedRoute from './Components/auth/ProtectedRoute'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="jobs" element={<JobsPage />} />
          <Route path="jobs/:id" element={<JobDetailPage />} />
          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="jobs/create"
            element={
              <ProtectedRoute requireEmployer>
                <CraeteJobPage />
              </ProtectedRoute>
            }
          />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route
            path="*"
            element={
              <div className="text-center py-20">
                <p className="text-6xl mb-4 text-gray-900 dark:text-white">
                  404
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  Page Not Found
                </p>
              </div>
            }
          />
        </Route>
      </Routes>
    </>
  );
}
export default App
