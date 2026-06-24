import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import AIChatbot from '@/components/layout/AIChatbot'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { LandingPage } from '@/pages/landing/LandingPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { SignupPage } from '@/pages/auth/SignupPage'
import OverviewPage from '@/pages/dashboard/OverviewPage'
import PlannerPage from '@/pages/dashboard/PlannerPage'
import HousingPage from '@/pages/dashboard/HousingPage'
import ServicesPage from '@/pages/dashboard/ServicesPage'
import UtilitiesPage from '@/pages/dashboard/UtilitiesPage'
import JobsPage from '@/pages/dashboard/JobsPage'
import BudgetPage from '@/pages/dashboard/BudgetPage'
import DocumentsPage from '@/pages/dashboard/DocumentsPage'
import CommunityPage from '@/pages/dashboard/CommunityPage'
import NotificationsPage from '@/pages/dashboard/NotificationsPage'
import SettingsPage from '@/pages/dashboard/SettingsPage'
import CitiesPage from '@/pages/dashboard/CitiesPage'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return <LoadingSpinner text="Loading..." />
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<OverviewPage />} />
          <Route path="planner" element={<PlannerPage />} />
          <Route path="housing" element={<HousingPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="utilities" element={<UtilitiesPage />} />
          <Route path="jobs" element={<JobsPage />} />
          <Route path="budget" element={<BudgetPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="cities" element={<CitiesPage />} />
        </Route>
      </Routes>
      <AIChatbot />
    </BrowserRouter>
  )
}
