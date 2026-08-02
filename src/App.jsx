import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/public/Home';
import Dashboard from './pages/public/Dashboard';
import Locations from './pages/public/Locations';
import Charts from './pages/public/Charts';
import About from './pages/public/About';
import Literature from './pages/public/Literature';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import UploadJSON from './pages/admin/UploadJSON';
import UploadHistory from './pages/admin/UploadHistory';
import WeatherRecords from './pages/admin/WeatherRecords';
import Replicate from './pages/admin/Replicate';

// Protected Route Guard
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1e293b',
                color: '#f1f5f9',
                border: '1px solid #334155',
                borderRadius: '12px',
                fontSize: '14px',
              },
              success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
          <Routes>
            {/* ── Public Routes ────────────────────────────────────── */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/charts" element={<Charts />} />
              <Route path="/about" element={<About />} />
              <Route path="/literature" element={<Literature />} />
            </Route>

            {/* ── Admin Auth ───────────────────────────────────────── */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* ── Admin Protected Routes ───────────────────────────── */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="upload" element={<UploadJSON />} />
              <Route path="history" element={<UploadHistory />} />
              <Route path="records" element={<WeatherRecords />} />
              <Route path="replicate" element={<Replicate />} />
            </Route>

            {/* ── Catch All ────────────────────────────────────────── */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
