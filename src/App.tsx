/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LandingPage } from './pages/public/LandingPage';
import { CourseCatalog } from './pages/public/CourseCatalog';
import { CourseDetail } from './pages/public/CourseDetail';
import { AuthPage } from './pages/public/AuthPage';
import { Header, Footer } from './components/layout/Header';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-[#FAFAFA] font-sans text-[#0F0F0F] selection:bg-indigo-100 selection:text-indigo-900">
          <Header />
          <main className="pt-16">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/courses" element={<CourseCatalog />} />
              <Route path="/courses/:slug" element={<CourseDetail />} />
              <Route path="/auth" element={<AuthPage />} />

              {/* Portals (Placeholders for now) */}
              <Route path="/student/*" element={<div className="p-20 text-center">Student Portal Coming Soon</div>} />
              <Route path="/admin/*" element={<div className="p-20 text-center">Admin Portal Coming Soon</div>} />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  );
}
