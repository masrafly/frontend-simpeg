import { useState } from 'react';
import { Box, Typography, Button, Paper, Alert } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import api from '../services/api';

export default function Attendance() {
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const handleClockIn = async () => {
    try {
      // Mengirim request ke Backend Golang (POST /attendance)
      await api.post('/attendance', { status: 'Hadir' });
      setMsg('Berhasil melakukan absensi hari ini!');
      setError('');
    } catch (err) {
      setError('Gagal absen. Mungkin server mati atau Anda sudah absen.');
      setMsg('');
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', textAlign: 'center', mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>
          Rekap Absensi Harian
        </Typography>
        <Typography color="textSecondary" paragraph>
          Silakan klik tombol di bawah untuk mencatat kehadiran Anda hari ini.
        </Typography>

        {msg && <Alert severity="success" sx={{ mb: 2 }}>{msg}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Button 
          variant="contained" 
          size="large" 
          color="success"
          startIcon={<AccessTimeIcon />}
          onClick={handleClockIn}
          fullWidth
        >
          Absen Masuk (Clock In)
        </Button>
      </Paper>
    </Box>
  );
}