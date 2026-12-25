// App shell: premium NavBar + Footer around the existing routes (paths unchanged)
import React, { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import NewInspection from './pages/NewInspection'
import Results from './pages/Results'
import History from './pages/History'
import InspectionDetail from './pages/InspectionDetail'
import Plans from './pages/Plans'
import Compare from './pages/Compare'
import TechnicianStatus from './pages/TechnicianStatus'
import VerificationQueue from './pages/admin/VerificationQueue'
import AdminAccounts from './pages/admin/AdminAccounts'
import AdminRecords from './pages/admin/AdminRecords'
import AdminPlans from './pages/admin/AdminPlans'
import ChatbotWidget from './components/ChatbotWidget'

function PageShell() {
  const location = useLocation()
  const reduce = useReducedMotion()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  return (
    <motion.div
      key={location.pathname}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/inspections/new" element={<ProtectedRoute><NewInspection /></ProtectedRoute>} />
        <Route path="/inspections/:reference/results" element={<ProtectedRoute><Results /></ProtectedRoute>} />
        <Route path="/inspections/:reference" element={<ProtectedRoute><InspectionDetail /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
        <Route path="/compare" element={<ProtectedRoute><Compare /></ProtectedRoute>} />
        <Route path="/technician/status" element={<ProtectedRoute><TechnicianStatus /></ProtectedRoute>} />
        <Route path="/admin/verifications" element={<ProtectedRoute adminOnly><VerificationQueue /></ProtectedRoute>} />
        <Route path="/admin/accounts" element={<ProtectedRoute adminOnly><AdminAccounts /></ProtectedRoute>} />
        <Route path="/admin/records" element={<ProtectedRoute adminOnly><AdminRecords /></ProtectedRoute>} />
        <Route path="/admin/plans" element={<ProtectedRoute adminOnly><AdminPlans /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </motion.div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <NavBar />
      <PageShell />
      <Footer />
      <ChatbotWidget />
    </AuthProvider>
  )
}
