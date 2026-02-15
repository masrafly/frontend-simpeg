import { useState, useEffect } from 'react';
import { Box, Button, TextField, Typography, Paper, MenuItem, Alert, CircularProgress } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import api from '../services/api';

export default function AttendanceForm() {
  const [status, setStatus] = useState('Hadir');
  const [keterangan, setKeterangan] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });
  
  // State baru untuk mengecek status harian
  const [hasAttended, setHasAttended] = useState(false);
  const [loading, setLoading] = useState(true);

  // Cek Status Absen saat Halaman Dibuka
  useEffect(() => {
    const checkAttendance = async () => {
      try {
        // Ambil data absensi user
        const res = await api.get('/attendance'); // Endpoint ini mengembalikan history user (descending)
        
        if (res.data.length > 0) {
          const latestLog = res.data[0]; // Data paling atas (terbaru)
          const today = new Date().toISOString().split('T')[0]; // Ambil tanggal hari ini (YYYY-MM-DD)
          
          // Bandingkan tanggal data terakhir dengan hari ini
          if (latestLog.tanggal === today) {
            setHasAttended(true); // User sudah absen hari ini
          }
        }
      } catch (err) {
        console.error("Gagal cek status absen", err);
      } finally {
        setLoading(false);
      }
    };

    checkAttendance();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/attendance', { 
        status: status, 
        keterangan: keterangan 
      });
      
      // Jika sukses
      setMsg({ type: 'success', text: `Berhasil! Absen tercatat pukul ${res.data.waktu}` });
      setHasAttended(true); // Ubah tampilan jadi "Sudah Absen"
    } catch (err) {
      // Jika error (misal ditolak backend karena duplikat)
      const errorMsg = err.response?.data?.error || 'Gagal melakukan absen.';
      setMsg({ type: 'error', text: errorMsg });
    }
  };

  if (loading) {
    return <Box textAlign="center" mt={5}><CircularProgress /></Box>;
  }

  // JIKA SUDAH ABSEN HARI INI -> TAMPILKAN INI
  if (hasAttended) {
    return (
      <Box maxWidth={500} mx="auto" mt={4}>
        <Paper elevation={3} sx={{ p: 5, textAlign: 'center', bgcolor: '#e8f5e9' }}>
          <CheckCircleIcon sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
          <Typography variant="h5" fontWeight="bold" color="success.main" gutterBottom>
            Anda Sudah Absen Hari Ini
          </Typography>
          <Typography color="textSecondary">
            Terima kasih! Data kehadiran Anda untuk hari ini sudah tersimpan di sistem.
            Silakan kembali besok.
          </Typography>
          
          {/* Tampilkan pesan sukses jika baru saja submit */}
          {msg.text && <Alert severity="success" sx={{ mt: 3 }}>{msg.text}</Alert>}
        </Paper>
      </Box>
    );
  }

  // JIKA BELUM ABSEN -> TAMPILKAN FORM
  return (
    <Box maxWidth={500} mx="auto" mt={4}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom fontWeight="bold">
          Form Absensi Harian
        </Typography>
        <Typography paragraph color="textSecondary">
          Silakan isi status kehadiran Anda hari ini.
        </Typography>

        {msg.text && <Alert severity={msg.type} sx={{ mb: 2 }}>{msg.text}</Alert>}

        <form onSubmit={handleSubmit}>
          <TextField
            select fullWidth label="Status Kehadiran" margin="normal"
            value={status} onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="Hadir">Hadir</MenuItem>
            <MenuItem value="Izin">Izin</MenuItem>
            <MenuItem value="Sakit">Sakit</MenuItem>
            <MenuItem value="Dinas Luar">Dinas Luar</MenuItem>
          </TextField>

          <TextField
            fullWidth multiline rows={3}
            label="Keterangan / Catatan (Opsional)" margin="normal"
            placeholder="Contoh: Izin pulang cepat karena..."
            value={keterangan} onChange={(e) => setKeterangan(e.target.value)}
          />

          <Button 
            type="submit" variant="contained" size="large" fullWidth sx={{ mt: 3 }}
            startIcon={<SaveIcon />}
          >
            Kirim Absensi
          </Button>
        </form>
      </Paper>
    </Box>
  );
}