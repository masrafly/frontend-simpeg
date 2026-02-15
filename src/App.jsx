import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';
import Attendance from './pages/Attendance';
import AttendanceForm from './pages/AttendanceForm';
import AttendanceRecap from './pages/AttendanceRecap';

// Komponen Pembungkus untuk proteksi halaman
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route Login (Tanpa Layout Sidebar) */}
        <Route path="/" element={<Login />} />

        {/* Route Group dengan Layout Sidebar */}
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          
          {/* 1. Dashboard Utama (Statistik) */}
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* 2. Data Pegawai (Tabel) */}
          <Route path="/employees" element={<EmployeeList />} />
          
          {/* 3. Tambah Pegawai */}
          <Route path="/add-employee" element={<AddEmployee />} />

          {/* 4. Halaman Absensi */}
          <Route path="/attendance" element={<Attendance />} />

          {/* 5. Route Attendance */}
          <Route path="/attendance-form" element={<AttendanceForm />} />
          <Route path="/attendance-recap" element={<AttendanceRecap />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;