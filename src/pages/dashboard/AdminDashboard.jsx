import { useEffect, useState } from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material'; // Hapus CircularProgress jika tidak dipakai
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PieChartIcon from '@mui/icons-material/PieChart';
import api from '../../services/api';

export default function Dashboard() {
  // Inisialisasi state awal agar tidak error saat "stats" belum terisi
  const [stats, setStats] = useState({ 
    total_pegawai: 0, 
    total_hadir: 0, 
    persentase: 0 
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard-stats');
        // Pastikan res.data tidak null/undefined sebelum di-set
        if (res.data) {
             setStats(res.data);
        }
      } catch (err) {
        console.error("Gagal ambil stats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Komponen Kartu Kecil
  const StatCard = ({ title, value, icon, color }) => (
    <Paper elevation={3} sx={{ p: 3, display: 'flex', alignItems: 'center', height: '100%' }}>
      {/* Box Icon dengan warna background dinamis */}
      <Box sx={{ 
          p: 2, 
          borderRadius: '50%', 
          bgcolor: `${color}.light`, // Pastikan tema MUI mendukung ini, atau gunakan hex manual
          color: `${color}.main`, 
          mr: 2,
          display: 'flex'
        }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="body2" color="textSecondary">{title}</Typography>
        <Typography variant="h4" fontWeight="bold">
            {/* Tampilkan 0 jika loading atau value kosong */}
            {loading ? '...' : value}
        </Typography>
      </Box>
    </Paper>
  );

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
        Ringkasan Hari Ini
      </Typography>
      
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <StatCard 
            title="Total Pegawai" 
            value={stats.total_pegawai} 
            icon={<PeopleAltIcon fontSize="large"/>} 
            color="primary" 
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard 
            title="Pegawai Hadir" 
            value={stats.total_hadir} 
            icon={<CheckCircleIcon fontSize="large"/>} 
            color="success" 
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard 
            title="Persentase Kehadiran" 
            // Cek jika persentase ada isinya, baru di-toFixed
            value={`${stats.persentase ? stats.persentase.toFixed(1) : 0}%`} 
            icon={<PieChartIcon fontSize="large"/>} 
            color="warning" 
          />
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Aktivitas Terbaru</Typography>
        <Typography paragraph color="textSecondary">
          Belum ada aktivitas terbaru yang tercatat sistem.
        </Typography>
      </Paper>
    </Box>
  );
}