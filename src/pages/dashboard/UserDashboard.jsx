// src/pages/dashboard/UserDashboard.jsx
import { useEffect, useState } from 'react';
import { Box, Typography, Paper, Button, Grid, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import api from '../../services/api'; // <--- Path api naik 2 level

export default function UserDashboard() {
  const navigate = useNavigate();
  const nama = localStorage.getItem('nama');
  const [todayLog, setTodayLog] = useState(null);

  useEffect(() => {
    const fetchMyLog = async () => {
      try {
        const res = await api.get('/attendance'); // User hanya dapat datanya sendiri
        if (res.data.length > 0) {
          const latest = res.data[0];
          const today = new Date().toISOString().split('T')[0];
          // Cek apakah data paling atas adalah hari ini
          if (latest.tanggal === today) {
            setTodayLog(latest);
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchMyLog();
  }, []);

  return (
    <Box>
      {/* Kartu Welcome */}
      <Paper elevation={3} sx={{ p: 4, mb: 3, background: 'linear-gradient(135deg, #ffffff 30%, #f8f8f8 90%)', color: 'black' }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Halo, {nama}! 👋
        </Typography>
        <Typography variant="subtitle1">
          Selamat bekerja. Silakan cek status kehadiran Anda di bawah ini.
        </Typography>
      </Paper>

      {/* Status Absen */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Status Kehadiran Hari Ini</Typography>
            
            {todayLog ? (
              <Alert severity="success" icon={<AccessTimeIcon fontSize="inherit" />}>
                <Typography variant="body1" fontWeight="bold">
                  Anda sudah absen pada pukul {todayLog.waktu}
                </Typography>
                <Typography variant="caption">
                  Status: {todayLog.status} | Ket: {todayLog.keterangan || '-'}
                </Typography>
              </Alert>
            ) : (
              <Box>
                <Alert severity="warning" sx={{ mb: 2 }}>
                  Anda belum melakukan absensi hari ini.
                </Alert>
                <Button 
                  variant="contained" color="primary" 
                  onClick={() => navigate('/attendance-form')}
                >
                  Isi Absensi Sekarang
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}