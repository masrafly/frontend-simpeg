// src/pages/Dashboard.jsx
import AdminDashboard from './dashboard/AdminDashboard';
import UserDashboard from './dashboard/UserDashboard';

export default function Dashboard() {
  // Ambil Role dari Local Storage (disimpan saat Login)
  const role = localStorage.getItem('role');

  // Logika Percabangan Tampilan
  if (role === 'admin') {
    return <AdminDashboard />;
  } else {
    // Jika role user, staff, teknisi, dll masuk ke sini
    return <UserDashboard />;
  }
}